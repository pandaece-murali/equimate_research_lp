import { after, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseAddressList(raw?: string): string[] | undefined {
  if (!raw) return undefined;
  const list = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length > 0 ? list : undefined;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 5) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const fullName = String(body.fullName ?? "")
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 100);
    const mobile = String(body.mobile ?? "").trim().slice(0, 20);
    const email = String(body.email ?? "")
      .replace(/[\r\n]+/g, "")
      .trim()
      .slice(0, 150);
    const city = String(body.city ?? "")
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 80);
    const service = String(body.service ?? "General Enquiry")
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 60);
    const source = String(body.source ?? "landing-page")
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 60);
    const utmSource = String(body.utm_source ?? "").trim();
    const utmMedium = String(body.utm_medium ?? "").trim();
    const utmCampaign = String(body.utm_campaign ?? "").trim();
    const utmTerm = String(body.utm_term ?? "").trim();
    const utmContent = String(body.utm_content ?? "").trim();
    const gclid = String(body.gclid ?? "").trim();
    const fbclid = String(body.fbclid ?? "").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const digits = mobile.replace(/\D/g, "");
    const normalizedMobile =
      digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;

    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

    if (
      webhookUrl &&
      (!webhookUrl.startsWith("https://script.google.com/macros/s/") ||
        !webhookUrl.endsWith("/exec"))
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid GOOGLE_SHEETS_WEBHOOK_URL. It must be a deployed Apps Script Web App URL ending in /exec.",
        },
        { status: 500 }
      );
    }

    // Run Google Sheets sync + Gmail SMTP email in parallel after sending the fast response
    after(async () => {
      const tasks: Promise<void>[] = [];

      if (webhookUrl) {
        tasks.push(
          (async () => {
            const sheetRes = await fetch(webhookUrl, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({
                fullName,
                mobile: normalizedMobile,
                email,
                city,
                service,
                source,
                utm_source: utmSource,
                utm_medium: utmMedium,
                utm_campaign: utmCampaign,
                utm_term: utmTerm,
                utm_content: utmContent,
                gclid,
                fbclid,
                submittedAt,
              }),
              redirect: "follow",
            });

            const responseText = await sheetRes.text().catch(() => "");
            if (!sheetRes.ok || responseText.includes("<!DOCTYPE html>")) {
              console.error(
                "[Lead API] Google Sheets webhook error:",
                sheetRes.status,
                responseText.slice(0, 300)
              );
            }
          })()
        );
      }

      const rawSmtpUser = process.env.SMTP_USER?.trim() || "";
      const rawMailFrom = process.env.MAIL_FROM?.trim() || "";
      const smtpUser = rawSmtpUser.includes("@")
        ? rawSmtpUser
        : rawMailFrom.includes("@")
        ? rawMailFrom
        : "";
      const smtpPass = process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, "").trim();
      const mailTo = parseAddressList(process.env.MAIL_TO);
      const mailCc = parseAddressList(process.env.MAIL_CC);
      const mailBcc = parseAddressList(process.env.MAIL_BCC);

      if (smtpUser && smtpPass && mailTo) {
        tasks.push(
          (async () => {
            const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
            const smtpPort = Number(process.env.SMTP_PORT || "465");
            const mailFrom = rawMailFrom
              ? rawMailFrom.includes("<")
                ? rawMailFrom
                : `Equimate Research <${rawMailFrom}>`
              : `Equimate Research <${smtpUser}>`;

            const transporter = nodemailer.createTransport({
              host: smtpHost,
              port: smtpPort,
              secure: smtpPort === 465,
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            });

            await transporter.sendMail({
              from: mailFrom,
              to: mailTo,
              cc: mailCc,
              bcc: mailBcc,
              replyTo: email,
              subject: `New Equimate Research Enquiry: ${service} - ${fullName}`,
              text: [
                "New Lead Enquiry - Equimate Research",
                `Full Name: ${fullName}`,
                `Mobile: ${normalizedMobile}`,
                `Email: ${email}`,
                `City: ${city || "Not provided"}`,
                `Service: ${service}`,
                `Source: ${source}`,
                `UTM Source: ${utmSource || "direct"}`,
                `UTM Medium: ${utmMedium || "-"}`,
                `UTM Campaign: ${utmCampaign || "-"}`,
                `UTM Term: ${utmTerm || "-"}`,
                `UTM Content: ${utmContent || "-"}`,
                `GCLID: ${gclid || "-"}`,
                `FBCLID: ${fbclid || "-"}`,
                `Submitted At: ${submittedAt}`,
              ].join("\n"),
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                  <div style="background: #0f172a; color: #ffffff; padding: 18px 24px;">
                    <h2 style="margin: 0; font-size: 18px;">New Lead Enquiry &mdash; Equimate Research</h2>
                    <p style="margin: 4px 0 0; font-size: 12px; color: #6ee7b7;">SEBI Reg: INH000017806</p>
                  </div>
                  <div style="padding: 20px 24px; background: #ffffff; color: #1e293b; font-size: 14px; line-height: 1.6;">
                    <table style="width: 100%; border-collapse: collapse;">
                      <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Full Name:</td><td>${escapeHtml(fullName)}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">Mobile Number:</td><td>${escapeHtml(normalizedMobile)}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">Email Address:</td><td>${escapeHtml(email)}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">City:</td><td>${escapeHtml(city || "Not provided")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">Research Service:</td><td>${escapeHtml(service)}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">Form Source:</td><td>${escapeHtml(source)}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">UTM Source:</td><td>${escapeHtml(utmSource || "direct")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">UTM Medium:</td><td>${escapeHtml(utmMedium || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">UTM Campaign:</td><td>${escapeHtml(utmCampaign || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">UTM Term:</td><td>${escapeHtml(utmTerm || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">UTM Content:</td><td>${escapeHtml(utmContent || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">GCLID:</td><td>${escapeHtml(gclid || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">FBCLID:</td><td>${escapeHtml(fbclid || "-")}</td></tr>
                      <tr><td style="padding: 6px 0; font-weight: bold;">Submitted At:</td><td>${escapeHtml(submittedAt)}</td></tr>
                    </table>
                  </div>
                </div>
              `,
            });
          })()
        );
      }

      const results = await Promise.allSettled(tasks);
      results.forEach((res) => {
        if (res.status === "rejected") {
          console.error("[Lead API] Background task error:", res.reason);
        }
      });
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Lead API] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Equimate Research",
  description:
    "Privacy Policy for Equimate Research (SEBI Registration No.: INH000017806). Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/equimate-logo.webp"
              alt="Equimate Research Logo"
              width={118}
              height={32}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline-block border-l border-slate-200 pl-3 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              SEBI Reg: INH000017806
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-5">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Legal &amp; Compliance
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Entity: Equimate Research &bull; SEBI Registration No.:
              INH000017806
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry or request information on our website,
              Equimate Research may collect personal details that you
              voluntarily provide, including your Full Name, Mobile Number,
              Email Address, City, and selected Research Service category.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. How We Use Your Information
            </h2>
            <p>Your information is used strictly for:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Responding to your enquiry regarding our equity cash, stock
                options, swing research, or combined research subscriptions.
              </li>
              <li>
                Explaining service features, applicable fees, terms, and
                regulatory disclosures.
              </li>
              <li>
                Fulfilling KYC, onboarding, and record-keeping obligations under
                applicable SEBI Research Analyst regulations.
              </li>
              <li>
                Sending service-related communications and regulatory updates.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. Data Sharing &amp; Confidentiality
            </h2>
            <p>
              Equimate Research does not sell, rent, or trade your personal
              information to third parties for marketing purposes. Information
              may be disclosed only where required by law, court order, or
              regulatory authorities such as SEBI.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. Data Security &amp; Retention
            </h2>
            <p>
              We implement reasonable administrative and technical safeguards to
              protect your contact details from unauthorized access or
              disclosure. Records are retained in accordance with statutory and
              regulatory requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              5. Your Consent &amp; Contact
            </h2>
            <p>
              By submitting the enquiry form, you consent to being contacted by
              Equimate Research via phone, SMS, WhatsApp, or email regarding your
              enquiry. You may request access, correction, or deletion of your
              contact information by writing to{" "}
              <a
                href="mailto:support@equimate.in"
                className="text-emerald-700 font-semibold underline"
              >
                support@equimate.in
              </a>{" "}
              or calling +91 9661038865.
            </p>
            <p className="text-xs text-slate-500 pt-2">
              Registered Office: 51, C Sector, Indrapuri, Piplani Huzur, Bhopal,
              Madhya Pradesh &ndash; 462022.
            </p>
          </section>
        </article>
      </main>

      <footer className="bg-slate-950 text-slate-400 py-8 px-4 text-xs">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="font-bold text-amber-400 uppercase">
            Mandatory Risk Disclaimer
          </p>
          <p>
            Investment in securities market are subject to market risks. Read all
            the related documents carefully before investing. Registration granted
            by SEBI and certification from NISM in no way guarantee performance
            of the intermediary or provide any assurance of returns to
            investors.
          </p>
          <p className="text-slate-500 pt-1">
            &copy; 2026 Equimate Research. All rights reserved. &bull; SEBI
            Registration No.: INH000017806
          </p>
        </div>
      </footer>
    </div>
  );
}

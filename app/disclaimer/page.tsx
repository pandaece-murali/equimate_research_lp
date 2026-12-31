import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer & Regulatory Disclosures | Equimate Research",
  description:
    "Mandatory SEBI Risk Disclaimer and Regulatory Disclosures for Equimate Research (SEBI Registration No.: INH000017806).",
};

export default function DisclaimerPage() {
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
              SEBI Regulatory Compliance
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Disclaimer &amp; Risk Disclosures
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Entity: Equimate Research &bull; SEBI Registration No.:
              INH000017806
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 space-y-2 text-amber-950">
            <p className="font-bold uppercase text-xs tracking-wider">
              Mandatory SEBI Risk Disclaimer
            </p>
            <p>
              Investment in securities market are subject to market risks. Read
              all the related documents carefully before investing.
            </p>
            <p>
              Registration granted by SEBI and certification from NISM in no way
              guarantee performance of the intermediary or provide any assurance
              of returns to investors.
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. No Assurance or Guarantee of Returns
            </h2>
            <p>
              Equimate Research does not guarantee profits, accuracy, or
              predetermined returns. Securities-market participation involves
              market risks, including possible loss of capital. Past
              performance, where referenced, is not indicative of future
              results.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. Derivatives &amp; Options Risk Disclosure
            </h2>
            <p>
              Trading in equity derivatives and stock options carries substantial
              risk and may not be suitable for all market participants.
              Subscribers should evaluate their financial situation, risk
              tolerance, and objectives before acting on any research view.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. No Execution or Account Handling
            </h2>
            <p>
              Equimate Research does not execute trades on behalf of customers,
              does not seek demat/trading credentials, and does not offer
              profit-sharing or portfolio management services.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. Registered Entity Details
            </h2>
            <p>
              <strong>Registered Entity:</strong> Equimate Research
              <br />
              <strong>SEBI Registration No.:</strong> INH000017806
              <br />
              <strong>Registered Office:</strong> 51, C Sector, Indrapuri,
              Piplani Huzur, Bhopal, Madhya Pradesh &ndash; 462022.
              <br />
              <strong>Email:</strong> support@equimate.in |{" "}
              <strong>Phone:</strong> +91 9661038865
            </p>
          </section>
        </article>
      </main>

      <footer className="bg-slate-950 text-slate-400 py-8 px-4 text-xs">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="text-slate-500">
            &copy; 2026 Equimate Research. All rights reserved. &bull; SEBI
            Registration No.: INH000017806
          </p>
        </div>
      </footer>
    </div>
  );
}

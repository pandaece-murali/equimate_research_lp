import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Equimate Research",
  description:
    "Terms and Conditions governing the use of Equimate Research website and securities-market research subscription services (SEBI Reg: INH000017806).",
};

export default function TermsAndConditionsPage() {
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
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Entity: Equimate Research &bull; SEBI Registration No.:
              INH000017806
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. Scope of Services
            </h2>
            <p>
              Equimate Research is a SEBI-registered Research Entity (SEBI
              Registration No.: INH000017806) providing structured
              securities-market research across Equity Cash Research, Stock
              Options Research, Swing Stock Cash Research, and Equimate Combo
              offerings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. No Trade Execution or Portfolio Management
            </h2>
            <p>
              Equimate Research does not execute trades on behalf of customers,
              does not manage client demat/trading accounts, and does not accept
              funds for trading or investment. All market decisions remain the
              sole responsibility of the subscriber.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. No Guarantee of Returns
            </h2>
            <p>
              Equimate Research does not guarantee profits, assured returns, or
              capital protection. Securities-market participation involves
              inherent market risks, including possible loss of capital.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. Subscription &amp; KYC Compliance
            </h2>
            <p>
              Subscription access is subject to completion of applicable KYC
              requirements, acceptance of the Most Important Terms and
              Conditions (MITC) / Disclosure Document, and payment of disclosed
              subscription fees through sanctioned banking channels.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              5. Intellectual Property &amp; Governing Law
            </h2>
            <p>
              All research reports, analysis, and communications shared by
              Equimate Research are intended solely for the subscribed recipient
              and may not be redistributed or resold. These terms are governed
              by the laws of India, with jurisdiction at Bhopal, Madhya Pradesh.
            </p>
            <p className="text-xs text-slate-500 pt-2">
              Contact: support@equimate.in | +91 9661038865 | Registered Office:
              51, C Sector, Indrapuri, Piplani Huzur, Bhopal, Madhya Pradesh
              &ndash; 462022.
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

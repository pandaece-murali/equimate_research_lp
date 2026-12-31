import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Equimate Research",
  description:
    "Refund and Cancellation Policy for Equimate Research subscription services (SEBI Registration No.: INH000017806).",
};

export default function RefundCancellationPolicyPage() {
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
              Refund &amp; Cancellation Policy
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Entity: Equimate Research &bull; SEBI Registration No.:
              INH000017806
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. Review Before Subscribing
            </h2>
            <p>
              Before subscribing to any research service offered by Equimate
              Research, prospective clients are advised to carefully review the
              service scope, subscription tenure, applicable fee structure,
              Terms &amp; Conditions, and Risk Disclosures.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. Cancellation &amp; Refund Requests
            </h2>
            <p>
              Research services are information-based subscriptions. Once
              onboarding is completed and research services are activated,
              subscription fees are generally non-refundable for the active
              period already utilized, unless otherwise required under
              applicable SEBI regulations.
            </p>
            <p>
              Where a pro-rata refund or cancellation is applicable under
              SEBI&apos;s Research Analyst guidelines (such as premature
              termination of service or unutilized advance period where
              mandated), the eligible pro-rata amount for the remaining
              unutilized period will be processed after deducting applicable
              statutory taxes and charges.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. Duplicate or Failed Transactions
            </h2>
            <p>
              In case of duplicate payment or an erroneous debit where the
              subscription was not activated, the verified excess amount will be
              refunded to the original payment source within 7&ndash;10 working
              days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. How to Raise a Request
            </h2>
            <p>
              To request cancellation or raise a billing query, please email{" "}
              <a
                href="mailto:support@equimate.in"
                className="text-emerald-700 font-semibold underline"
              >
                support@equimate.in
              </a>{" "}
              with your registered name, mobile number, and transaction
              reference, or call +91 9661038865.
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

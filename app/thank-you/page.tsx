"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const service = searchParams.get("service");

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 text-center shadow-2xl space-y-6 animate-fade-in-up">
      <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center animate-cta-pulse">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <div className="space-y-3">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 rounded-full">
          Enquiry Received
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Thank You{name ? `, ${name}` : ""}!
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
          Your enquiry
          {service ? (
            <>
              {" "}
              for{" "}
              <span className="font-semibold text-emerald-300">{service}</span>
            </>
          ) : null}{" "}
          has been submitted. Our team at{" "}
          <strong className="text-white">Equimate Research</strong> will contact
          you shortly to share service details, subscription terms, and
          applicable disclosures.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 text-left pt-2">
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            01. Verification
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Our team reviews your selected research segment and enquiry details.
          </p>
        </div>
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            02. Service Walkthrough
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            We explain available research plans, scope, and applicable terms.
          </p>
        </div>
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            03. Transparent Onboarding
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Clear fee communication and mandatory regulatory disclosures.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
        <Link
          href="/#services"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold tracking-wide text-white hover:bg-emerald-500 transition-colors"
        >
          <span>EXPLORE RESEARCH SERVICES</span>
        </Link>
        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 px-6 py-3 text-sm font-bold tracking-wide text-white hover:bg-slate-800 transition-colors"
        >
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      {/* Top Compliance Strip */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <span>
            Equimate Research &bull; SEBI Registration No.:{" "}
            <strong className="text-white font-semibold">INH000017806</strong>
          </span>
          <span className="text-slate-400">
            Investment in securities market are subject to market risks.
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/equimate-logo.webp"
              alt="Equimate Research Logo"
              width={132}
              height={36}
              priority
              className="h-9 w-auto object-contain"
            />
            <span className="hidden sm:inline-block border-l border-slate-200 pl-3 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              SEBI Reg: INH000017806
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 hover:text-emerald-700 transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Main Confirmation */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="w-full max-w-3xl">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-slate-900 border border-slate-800 p-12 text-center text-slate-300">
                Loading confirmation...
              </div>
            }
          >
            <ThankYouContent />
          </Suspense>
        </div>
      </main>

      {/* Footer Risk Disclaimer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-3 text-xs text-slate-400 leading-relaxed">
          <p className="font-bold uppercase tracking-wider text-amber-400">
            MANDATORY RISK DISCLAIMER
          </p>
          <p>
            Investment in securities market are subject to market risks. Read all
            the related documents carefully before investing. Registration granted
            by SEBI and certification from NISM in no way guarantee performance
            of the intermediary or provide any assurance of returns to
            investors. Equimate does not guarantee profits or predetermined
            returns.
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

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

function RevealOnScroll({
  children,
  className = "",
  variant = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "scale";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
      ? "reveal-right"
      : variant === "scale"
      ? "reveal-scale"
      : "reveal-up";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${visible ? "reveal-visible" : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}

type ServiceOption =
  | "Equity Cash Research"
  | "Stock Options Research"
  | "Swing Stock Cash Research"
  | "Equimate Combo"
  | "General Enquiry";

function ServiceIcon({
  index,
  className = "w-5 h-5",
}: {
  index: number;
  className?: string;
}) {
  switch (index) {
    case 0:
      // Equity Cash Research - Candlestick / Trend Bars
      return (
        <svg
          className={className}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M3 3v18h18M7 14l4-4 3 3 6-6m0 0h-4m4 0v4"
          />
        </svg>
      );
    case 1:
      // Stock Options Research - Derivatives / Layers
      return (
        <svg
          className={className}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 3l8 4.5-8 4.5-8-4.5L12 3zm0 9l8 4.5-8 4.5-8-4.5L12 12z"
          />
        </svg>
      );
    case 2:
      // Swing Stock Cash Research - Wave / Swing Curve
      return (
        <svg
          className={className}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M3 15c2.5-6 5-6 7.5 0s5 6 7.5 0l3-6"
          />
          <circle cx="21" cy="9" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      // Equimate Combo - Combined Grid / Shield
      return (
        <svg
          className={className}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M4 5a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm9 0a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1V5zM4 14a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5zm9 3.5a3.5 3.5 0 117 0 3.5 3.5 0 01-7 0z"
          />
        </svg>
      );
  }
}

function WhyChooseIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14zm-2-7h4m-2-2v4"
          />
        </svg>
      );
    case 1:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      );
    case 2:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      );
  }
}

function ProcessIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
      );
    case 1:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      );
    case 2:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
  }
}

const SERVICES: {
  number: string;
  title: ServiceOption;
  shortSubtitle: string;
  description: string;
  cta: string;
  tag: string;
}[] = [
  {
    number: "01",
    title: "Equity Cash Research",
    shortSubtitle: "Cash Market Stocks",
    description:
      "Research and analysis relating to the equity cash market, covering relevant stocks and market developments.",
    cta: "EXPLORE EQUITY RESEARCH",
    tag: "Cash Segment",
  },
  {
    number: "02",
    title: "Stock Options Research",
    shortSubtitle: "Equity Derivatives",
    description:
      "Structured research and analysis relating to stock options and equity derivatives, with consideration of associated market risks.",
    cta: "EXPLORE OPTIONS RESEARCH",
    tag: "Derivatives Segment",
  },
  {
    number: "03",
    title: "Swing Stock Cash Research",
    shortSubtitle: "Swing Equity Analysis",
    description:
      "Explore research services focused on swing-oriented equity cash market analysis.",
    cta: "VIEW SERVICE DETAILS",
    tag: "Swing Analysis",
  },
  {
    number: "04",
    title: "Equimate Combo",
    shortSubtitle: "Combined Research",
    description:
      "Explore the combined research subscription offering and understand the services included.",
    cta: "EXPLORE COMBO",
    tag: "Combined Offering",
  },
];

const WHY_CHOOSE = [
  {
    title: "Research-Driven Approach",
    description:
      "Research and analysis based on relevant securities-market information.",
  },
  {
    title: "Structured Methodology",
    description:
      "A systematic approach to understanding market developments.",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear information about research services, subscription terms and applicable fees.",
  },
  {
    title: "Risk Awareness",
    description:
      "Understanding market uncertainty and associated securities-market risks.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Market Observation",
    description:
      "Review relevant securities-market developments and available information.",
  },
  {
    step: "02",
    title: "Research & Analysis",
    description:
      "Apply relevant analytical methods to evaluate market information.",
  },
  {
    step: "03",
    title: "Research Communication",
    description:
      "Communicate research findings and relevant considerations to subscribers.",
  },
  {
    step: "04",
    title: "Risk Awareness",
    description:
      "Highlight relevant market risks and research limitations.",
  },
];

const TARGET_PARTICIPANTS = [
  "Individuals interested in equity cash research.",
  "Stock market research participants.",
  "Swing-oriented equity research participants.",
  "Stock options market participants.",
  "Individuals exploring structured securities-market research.",
  "Market participants looking for research subscription services.",
];

function AnimatedCounter({
  target,
  duration = 1400,
}: {
  target: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let frameId: number;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, target, duration]);

  return <span ref={ref}>{count.toLocaleString("en-US")}</span>;
}

const KEY_STATS = [
  { value: 1000, label: "Working Clients" },
  { value: 7, label: "Years Of Experience" },
  { value: 15, label: "Expert Consultant" },
  { value: 24, label: "Support" },
];

const ANONYMOUS_TESTIMONIALS = [
  {
    segment: "Equity Cash Research",
    quote:
      "Clear, structured research notes that helped me understand market developments and risk factors before taking decisions.",
  },
  {
    segment: "Stock Options Research",
    quote:
      "Transparent communication of research methodology, applicable terms, and risk considerations without unrealistic claims.",
  },
  {
    segment: "Swing Stock Cash Research",
    quote:
      "Well-organized swing research updates with disciplined analytical context and prompt support whenever I had questions.",
  },
  {
    segment: "Equimate Combo",
    quote:
      "Having both equity cash and stock options research in one structured subscription makes tracking market views much simpler.",
  },
  {
    segment: "Equity Cash Research",
    quote:
      "Professional and responsive team. Everything from subscription terms to regulatory disclosures was explained clearly.",
  },
];

const FAQS = [
  {
    question: "Q1. What is Equimate?",
    answer:
      "Equimate provides securities-market research services covering equity cash and stock options research.",
  },
  {
    question: "Q2. Is Equimate SEBI registered?",
    answer:
      "Equimate identifies itself as a SEBI-registered Research Entity with registration number INH000017806.",
  },
  {
    question: "Q3. What research services does Equimate offer?",
    answer:
      "Equimate lists Equity Cash Research, Stock Options Research, Swing Stock Cash Research and Equimate Combo.",
  },
  {
    question: "Q4. Does Equimate execute trades on behalf of customers?",
    answer:
      "No. Equimate states that it does not execute trades on behalf of customers.",
  },
  {
    question: "Q5. Does Equimate guarantee profits or returns?",
    answer:
      "No. Equimate does not guarantee profits or predetermined returns. Securities-market participation involves risks.",
  },
  {
    question: "Q6. How can I enquire about subscriptions?",
    answer:
      "Submit the enquiry form to learn about available research services, subscription fees and applicable terms.",
  },
  {
    question: "Q7. Where can I find regulatory disclosures?",
    answer:
      "You can access the regulatory information and applicable disclosures through the dedicated compliance section of the website.",
  },
];

export default function EquimateLandingPage() {
  const router = useRouter();
  const [selectedService, setSelectedService] =
    useState<ServiceOption>("Equity Cash Research");
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    city: "",
    consent: false,
  });
  const [quickForm, setQuickForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    consent: true,
  });
  const [quickError, setQuickError] = useState<string | null>(null);
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showDisclosureModal, setShowDisclosureModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const utmRef = useRef({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    gclid: "",
    fbclid: "",
  });
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    router.prefetch("/thank-you");

    try {
      const search = new URLSearchParams(window.location.search);
      const keys = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "gclid",
        "fbclid",
      ] as const;

      const hasUrlUtm = keys.some((k) => search.get(k));
      if (hasUrlUtm) {
        const nextUtm = {
          utm_source: search.get("utm_source") || "",
          utm_medium: search.get("utm_medium") || "",
          utm_campaign: search.get("utm_campaign") || "",
          utm_term: search.get("utm_term") || "",
          utm_content: search.get("utm_content") || "",
          gclid: search.get("gclid") || "",
          fbclid: search.get("fbclid") || "",
        };
        sessionStorage.setItem("equimate_utm", JSON.stringify(nextUtm));
        utmRef.current = nextUtm;
      } else {
        const saved = sessionStorage.getItem("equimate_utm");
        if (saved) {
          utmRef.current = JSON.parse(saved);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [router]);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && scrollBarRef.current) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        scrollBarRef.current.style.width = `${pct}%`;
      }
    };
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateProgress();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToEnquiryWithService = (service: ServiceOption) => {
    setSelectedService(service);
    setFormSubmitted(false);
    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const normalizeIndianMobile = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
      return digits.slice(1);
    }
    return digits;
  };

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError(null);

    if (quickForm.fullName.trim().length < 2) {
      setQuickError("Please enter your full name (at least 2 characters).");
      return;
    }
    const normalizedMobile = normalizeIndianMobile(quickForm.mobile);
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      setQuickError(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quickForm.email.trim())) {
      setQuickError("Please enter a valid email address.");
      return;
    }
    if (!quickForm.consent) {
      setQuickError(
        "Please accept the consent and terms to submit your enquiry."
      );
      return;
    }

    setQuickSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: quickForm.fullName.trim(),
          mobile: normalizedMobile,
          email: quickForm.email.trim(),
          city: "",
          service: selectedService,
          source: "hero-form",
          ...utmRef.current,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setQuickError(
          data.error || "Unable to submit enquiry. Please try again."
        );
        setQuickSubmitting(false);
        return;
      }

      setQuickSubmitted(true);
      const params = new URLSearchParams({
        name: quickForm.fullName.trim(),
        service: selectedService,
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setQuickError("Network error. Please try again.");
      setQuickSubmitting(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (formData.fullName.trim().length < 2) {
      setFormError("Please enter your full name (at least 2 characters).");
      return;
    }
    const normalizedMobile = normalizeIndianMobile(formData.mobile);
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      setFormError(
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (formData.city.trim().length < 2) {
      setFormError("Please enter a valid city name.");
      return;
    }
    if (!formData.consent) {
      setFormError(
        "Please accept the consent and terms to submit your enquiry."
      );
      return;
    }

    setFormSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          mobile: normalizedMobile,
          email: formData.email.trim(),
          city: formData.city.trim(),
          service: selectedService,
          source: "main-enquiry-form",
          ...utmRef.current,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFormError(
          data.error || "Unable to submit enquiry. Please try again."
        );
        setFormSubmitting(false);
        return;
      }

      setFormSubmitted(true);
      const params = new URLSearchParams({
        name: formData.fullName.trim(),
        service: selectedService,
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setFormError("Network error. Please try again.");
      setFormSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-950">
      {/* Scroll Progress Bar */}
      <div
        ref={scrollBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[3px] w-0 bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500"
      />

      {/* Top Compliance Strip */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse-soft" />
            <span>
              Equimate Research &bull; SEBI Registration No.:{" "}
              <strong className="text-white font-semibold">INH000017806</strong>
            </span>
          </span>
          <span className="text-slate-400">
            Investment in securities market are subject to market risks.
          </span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <Image
              src="/equimate-logo.webp"
              alt="Equimate Research Logo"
              width={132}
              height={36}
              priority
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:inline-block border-l border-slate-200 pl-3 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              SEBI Reg: INH000017806
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#about"
              className="hover:text-emerald-700 transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-emerald-700 transition-colors"
            >
              Research Services
            </a>
            <a
              href="#process"
              className="hover:text-emerald-700 transition-colors"
            >
              Methodology
            </a>
            <a
              href="#compliance"
              className="hover:text-emerald-700 transition-colors"
            >
              Compliance
            </a>
            <a
              href="#faqs"
              className="hover:text-emerald-700 transition-colors"
            >
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#enquiry"
              className="hidden sm:inline-flex items-center gap-1.5 justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 hover:-translate-y-0.5 transition-all"
            >
              <span>ENQUIRE NOW</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm font-medium animate-fade-in-up">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-700 hover:text-emerald-700"
            >
              About Us
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-700 hover:text-emerald-700"
            >
              Research Services
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-700 hover:text-emerald-700"
            >
              Research Methodology
            </a>
            <a
              href="#compliance"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-700 hover:text-emerald-700"
            >
              Regulatory Credentials
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-700 hover:text-emerald-700"
            >
              FAQs
            </a>
            <a
              href="#enquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center rounded-lg bg-emerald-600 px-4 py-2.5 text-white font-semibold"
            >
              ENQUIRE NOW
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* 1. HERO SECTION (with all 4 services + quick callback inspired by reference layout) */}
        <section
          onMouseMove={(e) => {
            if (!spotlightRef.current) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            spotlightRef.current.style.background = `radial-gradient(650px circle at ${x}% ${y}%, rgba(20, 184, 166, 0.16), rgba(56, 189, 248, 0.06) 35%, transparent 65%)`;
          }}
          className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0b1b33] to-slate-950 text-white py-14 sm:py-20"
        >
          {/* Mouse-following spotlight glow */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(650px circle at 50% 40%, rgba(20, 184, 166, 0.16), rgba(56, 189, 248, 0.06) 35%, transparent 65%)",
            }}
          />
          {/* Colorful Ambient Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl animate-float-slow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl animate-float-slow"
          />
          {/* Subtle animated grid & glow background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(#34d399 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl animate-float-slow"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-5 items-start">
              {/* Block 1: Heading & Subheadline (Top-left on desktop, 1st on mobile) */}
              <div className="lg:col-start-1 lg:col-span-6 lg:row-start-1 space-y-4 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-300">
                  <svg
                    className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse-soft"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span>SEBI Registration No.: INH000017806</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
                  Research. Analyse.{" "}
                  <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                    Make Informed Decisions.
                  </span>
                </h1>

                <p className="text-lg sm:text-xl font-medium text-emerald-300">
                  Explore Professional Equity Cash &amp; Stock Options Research
                  Services.
                </p>
              </div>

              {/* Block 2: Supporting Copy, Segment Pills, Highlights & CTAs (Bottom-left on desktop, after form on mobile) */}
              <div className="order-3 lg:order-none lg:col-start-1 lg:col-span-6 lg:row-start-2 space-y-5 animate-fade-in-up">
                <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                  Access structured securities-market research, market analysis
                  and research-based insights through Equimate.
                </p>

                {/* Market Segments Strip */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {[
                    "Equity Cash",
                    "Nifty",
                    "Sensex",
                    "Bank Nifty",
                    "Derivatives",
                    "MCX Commodities",
                  ].map((segment) => (
                    <a
                      key={segment}
                      href="#services"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400/50 hover:text-white transition-all shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{segment}</span>
                    </a>
                  ))}
                </div>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    "Equity Cash Research",
                    "Stock Options Research",
                    "Swing Stock Cash Research",
                    "Structured Market Analysis",
                  ].map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-sm font-medium text-slate-100 hover:border-emerald-400/50 hover:bg-white/[0.1] transition-all shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                    >
                      <span className="text-emerald-400 shrink-0">
                        <ServiceIcon index={idx} className="w-4 h-4" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-emerald-950/50 hover:bg-emerald-500 hover:-translate-y-0.5 transition-all"
                  >
                    <span>EXPLORE RESEARCH SERVICES</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </a>
                  <a
                    href="#enquiry"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-slate-800/60 px-6 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-slate-800 hover:border-slate-500 hover:-translate-y-0.5 transition-all"
                  >
                    SPEAK WITH OUR TEAM
                  </a>
                </div>
              </div>

              {/* Block 3: Front-and-center Glassy Enquiry Form + 2x2 Services Grid (Right column on desktop, immediately after heading on mobile) */}
              <div className="order-2 lg:order-none lg:col-start-7 lg:col-span-6 lg:row-start-1 lg:row-span-2 space-y-5 animate-fade-in-up-delay">
                {/* Inline Glassy Enquiry Card (Front & Center) */}
                <div className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/15 p-5 sm:p-6 shadow-2xl shadow-emerald-950/30 ring-1 ring-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        Subscription Enquiry
                      </h2>
                      <p className="text-xs text-slate-300">
                        Selected:{" "}
                        <span className="text-emerald-400 font-semibold">
                          {selectedService}
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 backdrop-blur-md border border-emerald-400/30 px-2.5 py-1 text-[11px] font-mono text-emerald-300">
                      INH000017806
                    </span>
                  </div>

                  {quickSubmitted ? (
                    <div className="rounded-xl bg-emerald-950/60 backdrop-blur-md border border-emerald-500/40 p-4 text-center space-y-2">
                      <p className="text-sm font-bold text-white">
                        Enquiry Submitted Successfully
                      </p>
                      <p className="text-xs text-slate-300">
                        Thank you, {quickForm.fullName}. Our team will contact
                        you regarding{" "}
                        <span className="text-emerald-300 font-semibold">
                          {selectedService}
                        </span>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setQuickSubmitted(false);
                          setQuickForm({
                            fullName: "",
                            mobile: "",
                            email: "",
                            consent: true,
                          });
                        }}
                        className="text-xs text-emerald-400 underline cursor-pointer"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickSubmit} className="space-y-3">
                      <input
                        type="text"
                        required
                        minLength={2}
                        placeholder="Full Name *"
                        value={quickForm.fullName}
                        onChange={(e) =>
                          setQuickForm({
                            ...quickForm,
                            fullName: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-emerald-400 focus:bg-white/[0.1] focus:outline-none transition-all"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="tel"
                          inputMode="numeric"
                          required
                          maxLength={10}
                          placeholder="10-digit Mobile Number *"
                          value={quickForm.mobile}
                          onChange={(e) =>
                            setQuickForm({
                              ...quickForm,
                              mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                            })
                          }
                          className="w-full rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-emerald-400 focus:bg-white/[0.1] focus:outline-none transition-all"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email Address *"
                          value={quickForm.email}
                          onChange={(e) =>
                            setQuickForm({
                              ...quickForm,
                              email: e.target.value,
                            })
                          }
                          className="w-full rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-emerald-400 focus:bg-white/[0.1] focus:outline-none transition-all"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 text-[11px] text-slate-300 leading-snug cursor-pointer pt-0.5">
                        <input
                          type="checkbox"
                          checked={quickForm.consent}
                          onChange={(e) =>
                            setQuickForm({
                              ...quickForm,
                              consent: e.target.checked,
                            })
                          }
                          className="mt-0.5 h-3.5 w-3.5 rounded border-slate-500 bg-slate-900 text-emerald-500 focus:ring-emerald-500 shrink-0"
                        />
                        <span>
                          I agree to be contacted by Equimate Research and
                          accept the{" "}
                          <Link
                            href="/privacy-policy"
                            className="text-emerald-400 underline"
                          >
                            Privacy Policy
                          </Link>{" "}
                          &amp;{" "}
                          <Link
                            href="/terms-and-conditions"
                            className="text-emerald-400 underline"
                          >
                            Terms
                          </Link>
                          .
                        </span>
                      </label>

                      {quickError && (
                        <p className="text-xs text-rose-400 font-medium">
                          {quickError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={quickSubmitting}
                        className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-sm font-bold tracking-wide text-white hover:from-emerald-500 hover:to-teal-400 transition-all cursor-pointer shadow-lg shadow-emerald-950/50 animate-cta-pulse disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {quickSubmitting
                          ? "SUBMITTING..."
                          : "ENQUIRE ABOUT SUBSCRIPTIONS"}
                      </button>
                    </form>
                  )}
                </div>

                {/* 2x2 Glassy Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SERVICES.map((svc, idx) => {
                    const isActive = selectedService === svc.title;
                    return (
                      <button
                        key={svc.number}
                        type="button"
                        onClick={() => {
                          setSelectedService(svc.title);
                          setQuickSubmitted(false);
                        }}
                        className={`text-left rounded-xl p-4 backdrop-blur-xl border transition-all duration-200 cursor-pointer group shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] ${
                          isActive
                            ? "bg-emerald-500/15 border-emerald-400/70 shadow-lg shadow-emerald-950/40 -translate-y-0.5"
                            : "bg-white/[0.06] border-white/15 hover:border-emerald-400/50 hover:bg-white/[0.1]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-emerald-500/20 border border-emerald-400/25 text-emerald-300 group-hover:scale-110 transition-transform">
                            <ServiceIcon index={idx} className="w-4 h-4" />
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-emerald-300">
                            {svc.number}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                          {svc.title}
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {svc.shortSubtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1B. KEY METRICS BAR */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-y border-emerald-500/20 py-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.18), transparent 70%)",
            }}
          />
          <RevealOnScroll className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {KEY_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="group relative overflow-hidden rounded-2xl bg-slate-900/90 border border-slate-700/80 p-5 sm:p-7 text-center shadow-lg hover:border-emerald-400/60 hover:-translate-y-1.5 hover:shadow-emerald-950/50 transition-all duration-300"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-400 to-teal-400/0 opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="mx-auto mb-3 h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                    {idx === 0 && (
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    )}
                    {idx === 3 && (
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                    )}
                  </div>
                  <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent tracking-tight">
                    <AnimatedCounter target={stat.value} />
                  </p>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </section>

        {/* 2. ABOUT / MARKET APPROACH SECTION */}
        <section id="about" className="relative overflow-hidden py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <RevealOnScroll variant="left" className="lg:col-span-6 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                  <span>Equimate Research</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  A Smarter Approach to Understanding the Markets.
                </h2>
                <p className="text-lg sm:text-xl font-medium text-emerald-700">
                  Research-Driven Insights. Transparent Communication. Informed
                  Decisions.
                </p>
                <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
                  <p>
                    Understanding the securities market requires research,
                    analysis and awareness of market risks.
                  </p>
                  <p>
                    Equimate provides professional research services across
                    equity cash and stock options segments, focusing on
                    structured analysis, relevant market information and
                    transparent research communication.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-3">
                  <a
                    href="#services"
                    className="group w-full sm:w-auto inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-md hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
                  >
                    <span>DISCOVER OUR RESEARCH OFFERINGS</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                  <a
                    href="#enquiry"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold tracking-wide text-slate-800 hover:border-emerald-500 hover:text-emerald-700 hover:-translate-y-0.5 transition-all"
                  >
                    SPEAK WITH OUR TEAM
                  </a>
                </div>
              </RevealOnScroll>

              <RevealOnScroll variant="right" delay={120} className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden bg-white/80 backdrop-blur-md shadow-xl border border-slate-200/80 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <Image
                    src="/market-analysis.svg"
                    alt="Equimate Research Structured Market Analysis Illustration"
                    width={600}
                    height={420}
                    className="w-full h-auto block"
                  />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* 3. OUR RESEARCH SERVICES */}
        <section
          id="services"
          className="py-12 sm:py-16 bg-gradient-to-br from-emerald-50/70 via-slate-50 to-cyan-50/70 border-y border-slate-200/80"
        >
          <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-8 sm:mb-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                Our Research Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Explore Our Research Services.
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                Discover structured research offerings designed around different
                securities-market segments.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {[
                  "Equity Cash",
                  "Nifty",
                  "Sensex",
                  "Bank Nifty",
                  "Derivatives",
                  "MCX Commodities",
                ].map((segment) => (
                  <a
                    key={segment}
                    href="#enquiry"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-emerald-400 hover:text-emerald-700 hover:bg-emerald-50/70 transition-all"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{segment}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service, idx) => {
                const accentStyles = [
                  {
                    iconBg:
                      "bg-gradient-to-br from-emerald-600 to-teal-500 text-white",
                    tag: "text-emerald-700 bg-emerald-50 border border-emerald-200/70",
                    topBar: "from-emerald-500 to-teal-400",
                  },
                  {
                    iconBg:
                      "bg-gradient-to-br from-cyan-600 to-sky-500 text-white",
                    tag: "text-cyan-700 bg-cyan-50 border border-cyan-200/70",
                    topBar: "from-cyan-500 to-sky-400",
                  },
                  {
                    iconBg:
                      "bg-gradient-to-br from-indigo-600 to-violet-500 text-white",
                    tag: "text-indigo-700 bg-indigo-50 border border-indigo-200/70",
                    topBar: "from-indigo-500 to-violet-400",
                  },
                  {
                    iconBg:
                      "bg-gradient-to-br from-amber-500 to-orange-500 text-white",
                    tag: "text-amber-700 bg-amber-50 border border-amber-200/70",
                    topBar: "from-amber-500 to-orange-400",
                  },
                ][idx];
                return (
                <RevealOnScroll
                  key={service.number}
                  variant="scale"
                  delay={idx * 90}
                  className="flex"
                >
                  <div className="relative overflow-hidden w-full group flex flex-col justify-between rounded-2xl bg-white/85 backdrop-blur-lg border border-white/90 ring-1 ring-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:ring-emerald-300 transition-all duration-300">
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentStyles.topBar}`}
                  />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center h-11 w-11 rounded-xl shadow-sm group-hover:scale-110 transition-transform ${accentStyles.iconBg}`}
                      >
                        <ServiceIcon index={idx} className="w-5 h-5" />
                      </span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${accentStyles.tag}`}
                      >
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {service.number}. {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => scrollToEnquiryWithService(service.title)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-bold tracking-wide text-white hover:bg-gradient-to-r hover:from-emerald-600 hover:to-teal-500 transition-all cursor-pointer"
                    >
                      <span>{service.cta}</span>
                      <svg
                        className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </button>
                  </div>
                  </div>
                </RevealOnScroll>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#enquiry"
                className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
              >
                <span>KNOW MORE ABOUT OUR SERVICES</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </RevealOnScroll>
        </section>

        {/* 4. WHY CHOOSE EQUIMATE? */}
        <section className="py-12 sm:py-16 bg-white">
          <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-8 sm:mb-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                Why Choose Equimate?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Research Built on Clarity. Transparency. Discipline.
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                A structured approach to securities-market research with a focus
                on responsible communication.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE.map((item, idx) => (
                <RevealOnScroll
                  key={item.title}
                  variant="up"
                  delay={idx * 90}
                  className="flex"
                >
                  <div className="w-full group rounded-2xl bg-slate-50/80 backdrop-blur-md border border-slate-200/80 p-6 space-y-3 hover:bg-white hover:shadow-lg hover:-translate-y-1 hover:border-emerald-300 transition-all duration-300">
                  <div className="h-11 w-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <WhyChooseIcon index={idx} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
              >
                <span>VIEW RESEARCH PLANS</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </RevealOnScroll>
        </section>

        {/* 5. OUR RESEARCH PROCESS */}
        <section
          id="process"
          className="py-12 sm:py-16 bg-slate-900 text-white"
        >
          <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-8 sm:mb-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                Our Research Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                A Structured Approach to Market Research.
              </h2>
              <p className="text-base sm:text-lg text-slate-300">
                Our research process focuses on understanding market information
                and communicating research views responsibly.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item, idx) => (
                <RevealOnScroll
                  key={item.step}
                  variant="scale"
                  delay={idx * 90}
                  className="flex"
                >
                  <div className="w-full group relative rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] p-6 space-y-3 hover:border-emerald-400/60 hover:bg-white/[0.1] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <ProcessIcon index={idx} />
                    </span>
                    <span className="font-mono text-2xl font-bold text-emerald-400/80">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {item.step}. {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg hover:bg-emerald-500 hover:-translate-y-0.5 transition-all animate-cta-pulse"
              >
                <span>EXPLORE RESEARCH SERVICES</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-slate-800/70 px-6 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-slate-800 hover:border-emerald-500/60 hover:-translate-y-0.5 transition-all"
              >
                SPEAK WITH OUR TEAM
              </a>
            </div>
          </RevealOnScroll>
        </section>

        {/* 6. WHO CAN EXPLORE OUR SERVICES? */}
        <section className="py-12 sm:py-16 bg-white">
          <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  Who Can Explore Our Services?
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Research Services for Different Market Participants.
                </h2>
                <p className="text-base sm:text-lg text-slate-600">
                  Explore research offerings relevant to your securities-market
                  interests.
                </p>
                <div className="pt-1">
                  <a
                    href="#enquiry"
                    className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold tracking-wide text-white hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
                  >
                    <span>FIND THE RIGHT RESEARCH SERVICE</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {TARGET_PARTICIPANTS.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 hover:border-emerald-400 hover:bg-emerald-50/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                  >
                    <svg
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-slate-800 leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* 6B. ANONYMOUS SCROLLING TESTIMONIALS */}
        <section className="py-12 sm:py-14 bg-slate-950 text-white overflow-hidden border-y border-slate-800">
          <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
              Client Experience
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              What Market Participants Say About Our Research
            </h2>
          </RevealOnScroll>

          <div className="relative w-full overflow-hidden">
            <div className="animate-marquee gap-5 px-4">
              {[...ANONYMOUS_TESTIMONIALS, ...ANONYMOUS_TESTIMONIALS].map(
                (item, index) => (
                  <div
                    key={`${item.segment}-${index}`}
                    className="w-80 sm:w-96 shrink-0 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3 hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                        {item.segment}
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg
                            key={star}
                            className="w-3.5 h-3.5 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* 7. ENQUIRY FORM (below Testimonials) */}
        <section id="enquiry" className="py-12 sm:py-16 bg-white">
          <RevealOnScroll className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 shadow-xl border border-slate-800">
              <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
                  Subscription Enquiry
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Let&apos;s Help You Understand Our Research Services.
                </h2>
                <p className="text-sm sm:text-base text-slate-300">
                  Interested in our research offerings? Share your details to
                  learn about available subscriptions, service features and
                  applicable terms.
                </p>
              </div>

              {formSubmitted ? (
                <div className="rounded-2xl bg-emerald-950/60 border border-emerald-500/40 p-8 text-center space-y-4 animate-fade-in-up">
                  <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <svg
                      className="w-6 h-6"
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
                  <h3 className="text-xl font-bold text-white">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you,{" "}
                    <span className="font-semibold text-white">
                      {formData.fullName}
                    </span>
                    . Your enquiry regarding{" "}
                    <span className="font-semibold text-emerald-300">
                      {selectedService}
                    </span>{" "}
                    has been recorded. Our team will reach out to you on{" "}
                    {formData.mobile}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        fullName: "",
                        mobile: "",
                        email: "",
                        city: "",
                        consent: false,
                      });
                    }}
                    className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="mobile"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        inputMode="numeric"
                        required
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={formData.mobile}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                          })
                        }
                        className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                      >
                        City *
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        placeholder="Enter your city"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Select Research Service
                    </label>
                    <select
                      id="service"
                      value={selectedService}
                      onChange={(e) =>
                        setSelectedService(e.target.value as ServiceOption)
                      }
                      className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Equity Cash Research">
                        Equity Cash Research
                      </option>
                      <option value="Stock Options Research">
                        Stock Options Research
                      </option>
                      <option value="Swing Stock Cash Research">
                        Swing Stock Cash Research
                      </option>
                      <option value="Equimate Combo">Equimate Combo</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                    />
                    <label
                      htmlFor="consent"
                      className="text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      I agree to be contacted by Equimate regarding my enquiry.
                      I have read and accepted the{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-emerald-400 underline hover:text-emerald-300"
                      >
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="text-emerald-400 underline hover:text-emerald-300"
                      >
                        Terms &amp; Conditions
                      </Link>
                      .
                    </label>
                  </div>

                  {formError && (
                    <p className="text-xs sm:text-sm text-rose-400 font-medium">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg hover:bg-emerald-500 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formSubmitting
                      ? "SUBMITTING..."
                      : "ENQUIRE ABOUT SUBSCRIPTIONS"}
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </section>

        {/* 8. REGULATORY CREDENTIALS */}
        <section
          id="compliance"
          className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200/80"
        >
          <RevealOnScroll className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-12 space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span>Regulatory Credentials</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Transparency Is at the Core of Our Services.
                </h2>
                <p className="text-base sm:text-lg text-slate-600">
                  Committed to responsible research communication and regulatory
                  transparency.
                </p>
              </div>

              <div className="max-w-3xl mx-auto text-center text-slate-600 space-y-3 text-sm sm:text-base leading-relaxed">
                <p>
                  Equimate identifies itself as a SEBI-registered Research
                  Entity operating under the applicable SEBI Research Analysts
                  regulatory framework.
                </p>
                <p>
                  We believe in transparent communication of research services,
                  regulatory information, applicable terms and associated market
                  risks.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 hover:border-emerald-300 transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    SEBI Registration No.
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-slate-900">
                    INH000017806
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 hover:border-emerald-300 transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registered Entity
                  </p>
                  <p className="mt-1.5 text-base font-bold text-slate-900">
                    Equimate Research
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 hover:border-emerald-300 transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Registered Office
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-800 leading-snug">
                    51, C Sector, Indrapuri, Piplani Huzur, Bhopal, Madhya
                    Pradesh &ndash; 462022.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDisclosureModal(true)}
                  className="inline-flex items-center gap-2 justify-center rounded-lg border border-slate-900 bg-slate-900 px-6 py-3 text-xs font-bold tracking-wide text-white hover:bg-emerald-700 hover:border-emerald-700 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span>VIEW REGULATORY DISCLOSURES</span>
                </button>
                <a
                  href="#enquiry"
                  className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-6 py-3 text-xs font-bold tracking-wide text-white hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
                >
                  <span>ENQUIRE ABOUT SUBSCRIPTIONS</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* 9. FREQUENTLY ASKED QUESTIONS */}
        <section
          id="faqs"
          className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/80"
        >
          <RevealOnScroll className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-8 sm:mb-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                FAQs
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-white border border-slate-200 overflow-hidden transition-shadow hover:shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base pr-4">
                        {faq.question}
                      </span>
                      <svg
                        className={`w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in-up">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#enquiry"
                className="group inline-flex items-center gap-2 justify-center rounded-lg bg-emerald-600 px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md hover:bg-emerald-700 hover:-translate-y-0.5 transition-all animate-cta-pulse"
              >
                <span>STILL HAVE QUESTIONS? SPEAK WITH OUR TEAM</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </RevealOnScroll>
        </section>

        {/* 10. FINAL CTA SECTION */}
        <section className="py-12 sm:py-16 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 text-white">
          <RevealOnScroll className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Make Research a Part of Your Market Understanding.
            </h2>
            <p className="text-base sm:text-lg text-emerald-50 max-w-2xl mx-auto">
              Explore Equimate&apos;s Equity Cash and Stock Options Research
              Services. Understand our research approach, available
              subscriptions and applicable terms.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold tracking-wide text-emerald-900 hover:bg-emerald-50 hover:-translate-y-0.5 transition-all"
              >
                VIEW RESEARCH PLANS
              </a>
              <a
                href="#enquiry"
                className="group w-full sm:w-auto inline-flex items-center gap-2 justify-center rounded-lg border border-white/40 bg-emerald-800/40 px-6 py-3.5 text-sm font-bold tracking-wide text-white hover:bg-emerald-800 hover:-translate-y-0.5 transition-all"
              >
                <span>SPEAK WITH OUR TEAM</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      {/* 11. FOOTER CONTENT */}
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 border-t border-slate-800">
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            {/* Brand & Contact */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <div className="inline-block rounded-lg bg-white px-3 py-1.5 mb-3">
                  <Image
                    src="/equimate-logo.webp"
                    alt="Equimate Research Logo"
                    width={110}
                    height={28}
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <p className="text-sm text-slate-400">
                  Professional Equity Cash &amp; Stock Options Research
                  Services.
                </p>
              </div>
              <div className="space-y-2.5 text-sm text-slate-300 pt-1">
                <p className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-emerald-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>
                    <strong className="text-white">Email:</strong>{" "}
                    <a
                      href="mailto:support@equimate.in"
                      className="text-emerald-400 hover:underline"
                    >
                      support@equimate.in
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-emerald-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>
                    <strong className="text-white">Phone:</strong>{" "}
                    <a
                      href="tel:+919661038865"
                      className="text-emerald-400 hover:underline"
                    >
                      +91 9661038865
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <svg
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>
                    <strong className="text-white">Registered Office:</strong>{" "}
                    51, C Sector, Indrapuri, Piplani Huzur, Bhopal, Madhya
                    Pradesh &ndash; 462022.
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-emerald-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span>
                    <strong className="text-white">
                      SEBI Registration No.:
                    </strong>{" "}
                    <span className="font-mono text-emerald-300">
                      INH000017806
                    </span>
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    Equity Research
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    Options Research
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="hover:text-white transition-colors"
                  >
                    Research Methodology
                  </a>
                </li>
                <li>
                  <a
                    href="#enquiry"
                    className="hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    className="hover:text-white transition-colors"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Regulatory Information */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Regulatory Information
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  "SEBI Registration Details",
                  "Investor Charter",
                  "Disclosure Document",
                  "Investor Grievance Redressal",
                  "SCORES",
                  "Online Dispute Resolution (ODR)",
                  "Monthly Complaint Data",
                  "Compliance Officer Details",
                ].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setShowDisclosureModal(true)}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div id="footer-legal" className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Legal
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms & Conditions", href: "/terms-and-conditions" },
                  {
                    label: "Refund & Cancellation Policy",
                    href: "/refund-and-cancellation-policy",
                  },
                  { label: "Disclaimer", href: "/disclaimer" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* MANDATORY RISK DISCLAIMER */}
          <div className="pt-8 space-y-4">
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-6 space-y-2.5 text-xs text-slate-400 leading-relaxed">
              <p className="font-bold uppercase tracking-wider text-amber-400">
                MANDATORY RISK DISCLAIMER
              </p>
              <p>
                Investment in securities market are subject to market risks.
                Read all the related documents carefully before investing.
              </p>
              <p>
                Registration granted by SEBI and certification from NISM in no
                way guarantee performance of the intermediary or provide any
                assurance of returns to investors.
              </p>
              <p>
                Equimate does not guarantee profits or predetermined returns.
                Securities-market participation involves market risks, including
                possible loss of capital. Past performance, where referenced, is
                not indicative of future results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 pt-2">
              <p>&copy; 2026 Equimate Research. All rights reserved.</p>
              <p>SEBI Registration No.: INH000017806</p>
            </div>
          </div>
        </RevealOnScroll>
      </footer>

      {/* Sticky Bottom Footer CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-emerald-500/40 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </span>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                Structured Equity Cash &amp; Stock Options Research
              </p>
              <p className="text-[11px] text-emerald-400 font-medium">
                Equimate Research &bull; SEBI Reg: INH000017806
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 w-full sm:w-auto">
            <a
              href="#services"
              className="hidden sm:inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-500 hover:text-white transition-colors"
            >
              EXPLORE SERVICES
            </a>

            <a
              href="#enquiry"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-lg bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3 sm:py-2.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-emerald-950/50 hover:from-emerald-500 hover:to-teal-400 hover:-translate-y-0.5 transition-all animate-cta-pulse"
            >
              <span>ENQUIRE NOW</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Regulatory Disclosures Modal */}
      {showDisclosureModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclosure-modal-title"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden animate-fade-in-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h3
                id="disclosure-modal-title"
                className="text-lg font-bold text-slate-900"
              >
                Regulatory Disclosures &amp; Compliance Information
              </h3>
              <button
                type="button"
                onClick={() => setShowDisclosureModal(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-slate-700 max-h-[70vh] overflow-y-auto leading-relaxed">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <p>
                  <strong>SEBI Registration No.:</strong> INH000017806
                </p>
                <p>
                  <strong>Registered Entity:</strong> Equimate Research
                </p>
                <p>
                  <strong>Registered Office:</strong> 51, C Sector, Indrapuri,
                  Piplani Huzur, Bhopal, Madhya Pradesh &ndash; 462022.
                </p>
                <p>
                  <strong>Contact:</strong> support@equimate.in | +91
                  9661038865
                </p>
              </div>

              <p>
                Equimate Research operates as a SEBI-registered Research Entity
                under the applicable SEBI (Research Analysts) regulatory
                framework. Equimate does not execute trades on behalf of
                customers and does not provide any assurance or guarantee of
                returns.
              </p>
              <p>
                For complete Investor Charter, Disclosure Document, Grievance
                Redressal, SCORES, Online Dispute Resolution (ODR), Monthly
                Complaint Data, and legal policies, please contact{" "}
                <a
                  href="mailto:support@equimate.in"
                  className="text-emerald-700 font-semibold underline"
                >
                  support@equimate.in
                </a>
                .
              </p>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 space-y-1.5">
                <p className="font-bold uppercase">Mandatory Risk Disclaimer</p>
                <p>
                  Investment in securities market are subject to market risks.
                  Read all the related documents carefully before investing.
                  Registration granted by SEBI and certification from NISM in
                  no way guarantee performance of the intermediary or provide
                  any assurance of returns to investors.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setShowDisclosureModal(false)}
                className="rounded-lg bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

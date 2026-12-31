import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://research.equimate.in"),
  title:
    "Equimate Research | Professional Equity Cash & Stock Options Research Services",
  description:
    "Access structured securities-market research, equity cash research, stock options research, and swing stock cash research through Equimate Research. SEBI Registration No.: INH000017806.",
  keywords: [
    "Equimate Research",
    "Equimate",
    "Equity Cash Research",
    "Stock Options Research",
    "Swing Stock Cash Research",
    "SEBI Registered Research Analyst",
    "INH000017806",
    "Securities Market Research India",
    "Bhopal Research Analyst",
  ],
  authors: [{ name: "Equimate Research" }],
  creator: "Equimate Research",
  publisher: "Equimate Research",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.webp",
    shortcut: "/favicon.webp",
    apple: "/favicon.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://research.equimate.in",
    siteName: "Equimate Research",
    title:
      "Equimate Research | Professional Equity Cash & Stock Options Research Services",
    description:
      "Explore structured equity cash, stock options, and swing stock cash research services from Equimate Research (SEBI Reg: INH000017806).",
    images: [
      {
        url: "/equimate-logo.webp",
        width: 800,
        height: 250,
        alt: "Equimate Research",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Equimate Research | Professional Equity Cash & Stock Options Research Services",
    description:
      "Structured securities-market research across equity cash and stock options segments. SEBI Reg: INH000017806.",
    images: ["/equimate-logo.webp"],
  },
  other: {
    "geo.region": "IN-MP",
    "geo.placename": "Bhopal, Madhya Pradesh, India",
    "geo.position": "23.2599;77.4126",
    ICBM: "23.2599, 77.4126",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Equimate Research",
    url: "https://research.equimate.in",
    logo: "https://research.equimate.in/equimate-logo.webp",
    image: "https://research.equimate.in/equimate-logo.webp",
    email: "support@equimate.in",
    telephone: "+91-9661038865",
    description:
      "SEBI-registered Research Entity (INH000017806) providing structured Equity Cash Research, Stock Options Research, Swing Stock Cash Research, and Equimate Combo.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "51, C Sector, Indrapuri, Piplani Huzur",
      addressLocality: "Bhopal",
      addressRegion: "Madhya Pradesh",
      postalCode: "462022",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.2599,
      longitude: 77.4126,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Bhopal" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Securities Market Research Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Equity Cash Research",
            description:
              "Research and analysis relating to the equity cash market, covering relevant stocks and market developments.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Stock Options Research",
            description:
              "Structured research and analysis relating to stock options and equity derivatives, with consideration of associated market risks.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Swing Stock Cash Research",
            description:
              "Research services focused on swing-oriented equity cash market analysis.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Equimate Combo",
            description:
              "Combined research subscription offering across equity cash and stock options segments.",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Equimate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Equimate provides securities-market research services covering equity cash and stock options research.",
        },
      },
      {
        "@type": "Question",
        name: "Is Equimate SEBI registered?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Equimate identifies itself as a SEBI-registered Research Entity with registration number INH000017806.",
        },
      },
      {
        "@type": "Question",
        name: "What research services does Equimate offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Equimate lists Equity Cash Research, Stock Options Research, Swing Stock Cash Research and Equimate Combo.",
        },
      },
      {
        "@type": "Question",
        name: "Does Equimate execute trades on behalf of customers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Equimate states that it does not execute trades on behalf of customers.",
        },
      },
      {
        "@type": "Question",
        name: "Does Equimate guarantee profits or returns?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Equimate does not guarantee profits or predetermined returns. Securities-market participation involves risks.",
        },
      },
      {
        "@type": "Question",
        name: "How can I enquire about subscriptions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Submit the enquiry form to learn about available research services, subscription fees and applicable terms.",
        },
      },
      {
        "@type": "Question",
        name: "Where can I find regulatory disclosures?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can access the regulatory information and applicable disclosures through the dedicated compliance section of the website.",
        },
      },
    ],
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/components/company";
import { founder } from "@/components/siteData";
import { shareImage } from "@/components/seo";

// Plus Jakarta Sans, stored in the repo so neither the build nor the browser
// needs Google Fonts. One variable file covers every weight; it has Latin
// characters only. License: assets/fonts/OFL.txt.
const jakartaSans = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

// Names only the published services. Update if a service is published.
// Kept under about 155 characters so search results show it whole.
const siteDescription =
  "AI governance, document automation and FHIR data engineering for healthcare providers, health tech companies and health insurers anywhere in the US.";

// Kept under about 60 characters so search results show it whole.
const siteTitle = "Healthcare AI Consulting and Engineering | Nasken AI";

// Structured data (schema.org) so search engines know who runs the site.
// Built from company.ts and siteData.ts; no street address is published.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nasken AI",
  legalName: company.legalName,
  url: "https://www.nasken.ai",
  logo: "https://www.nasken.ai/logo.svg",
  email: company.email,
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boston",
    addressRegion: "MA",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
  founder: { "@type": "Person", name: founder.name, sameAs: founder.linkedin },
  sameAs: [company.linkedin, company.github],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: siteTitle,
  description:
    siteDescription,
  keywords: [
    "Healthcare AI",
    "Healthcare AI governance",
    "Health insurance AI",
    "Health plan AI",
    "AI readiness",
    "Document automation",
    "Prior authorization",
    "Healthcare data engineering",
    "FHIR",
    "HL7",
    "Health data interoperability",
    "Nasken AI",
  ],
  alternates: {
    canonical: "https://www.nasken.ai",
  },
  openGraph: {
    title: siteTitle,
    description:
      siteDescription,
    url: "https://www.nasken.ai",
    siteName: "Nasken AI",
    type: "website",
  },
  // No title or description here: every page would inherit the homepage's.
  // X falls back to each page's own og:title and og:description instead.
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakartaSans.variable}>
      <body className="font-sans bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-ink focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="min-h-screen print:min-h-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

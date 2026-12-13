import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Self-hosted at build time by next/font (no requests to Google from the browser).
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

// Names only the published services. Update if a service is published.
const siteDescription =
  "Nasken builds and reviews AI and data systems for healthcare providers, health tech companies and health plans: AI readiness and governance, document automation, and FHIR data engineering.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: "Nasken AI — AI and data engineering for healthcare and health plans",
  description:
    siteDescription,
  keywords: [
    "Healthcare AI",
    "Healthcare AI governance",
    "Health plan AI",
    "AI readiness",
    "Document automation",
    "Prior authorisation",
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
    title: "Nasken AI — AI and data engineering for healthcare and health plans",
    description:
      siteDescription,
    url: "https://www.nasken.ai",
    siteName: "Nasken AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nasken AI — AI and data engineering for healthcare and health plans",
    description:
      siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plexSans.variable} ${sourceSerif.variable}`}>
      <body className="font-sans bg-white text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-ink focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: "Nasken AI — AI, software engineering and consulting",
  description:
    "Nasken AI helps companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
  keywords: [
    "AI consulting",
    "Software engineering services",
    "Cloud engineering",
    "Custom AI agents",
    "Post-discharge RPM",
    "Remote Patient Monitoring",
    "FHIR",
    "Health data interoperability",
    "Diabetic foot ulcer",
    "Healthcare AI",
    "Nasken AI",
  ],
  alternates: {
    canonical: "https://www.nasken.ai",
  },
  openGraph: {
    title: "Nasken AI — AI, software engineering and consulting",
    description:
      "Nasken AI helps companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
    url: "https://www.nasken.ai",
    siteName: "Nasken AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nasken AI — AI, software engineering and consulting",
    description:
      "Nasken AI helps companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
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

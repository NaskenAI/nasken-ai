import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: "Nasken AI — AI, software engineering and consulting",
  description:
    "Nasken AI helps US companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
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
    "Karnataka",
  ],
  alternates: {
    canonical: "https://www.nasken.ai",
  },
  openGraph: {
    title: "Nasken AI — AI, software engineering and consulting",
    description:
      "Nasken AI helps US companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
    url: "https://www.nasken.ai",
    siteName: "Nasken AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nasken AI — AI, software engineering and consulting",
    description:
      "Nasken AI helps US companies design, build and review AI, software and cloud systems, and builds healthcare AI products: post-discharge remote patient monitoring and a FHIR interoperability toolkit.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="font-sans bg-white text-ink antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

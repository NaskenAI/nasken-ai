import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import BackToTop from "@/components/BackToTop";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: "Nasken | AI, software engineering and cloud consulting",
  description:
    "Nasken is an AI, software engineering and cloud consulting company based in Boston, working with clients worldwide. We help companies design, build and review AI and cloud systems that hold up in daily use, inside their own cloud accounts.",
  alternates: {
    canonical: "https://www.nasken.ai",
  },
  openGraph: {
    title: "Nasken | AI, software engineering and cloud consulting",
    description:
      "Nasken is an AI, software engineering and cloud consulting company based in Boston, working with clients worldwide. We help companies design, build and review AI and cloud systems that hold up in daily use, inside their own cloud accounts.",
    url: "https://www.nasken.ai",
    siteName: "Nasken",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nasken | AI, software engineering and cloud consulting",
    description:
      "Nasken is an AI, software engineering and cloud consulting company based in Boston, working with clients worldwide. We help companies design, build and review AI and cloud systems that hold up in daily use, inside their own cloud accounts.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans bg-white text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}

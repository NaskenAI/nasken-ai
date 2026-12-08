import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar, { type ProjectMenu } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { buildProjects, projectGroups, projectPath, projectsMenu } from "@/components/projectsData";
import { shareImage, siteDescription } from "@/components/seo";

// Plus Jakarta Sans, stored in the repo so neither the build nor the browser
// needs Google Fonts. One variable file covers every weight; it has Latin
// characters only. License: assets/fonts/OFL.txt.
const jakartaSans = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

// Kept under about 60 characters so search results show it whole.
const siteTitle = "Healthcare AI Consulting and Engineering — Nasken";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasken.ai"),
  title: siteTitle,
  description:
    siteDescription,
  alternates: {
    canonical: "https://www.nasken.ai",
  },
  openGraph: {
    title: siteTitle,
    description:
      siteDescription,
    url: "https://www.nasken.ai",
    siteName: "Nasken",
    type: "website",
  },
  // No title or description here: every page would inherit the homepage's.
  // X falls back to each page's own og:title and og:description instead.
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
  },
};

const projectMenu: ProjectMenu = {
  ...projectsMenu,
  groups: projectGroups
    .map((g) => ({
      title: g.title,
      items: buildProjects
        .filter((p) => p.group === g.id)
        .map((p) => ({
          href: projectPath(p.slug),
          name: p.name,
          statuses: p.statuses,
          line: p.menuLine,
        })),
    }))
    .filter((g) => g.items.length > 0),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakartaSans.variable}>
      <body className="font-sans bg-white text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-ink focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar projectMenu={projectMenu} />
        <main id="main" className="min-h-screen print:min-h-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

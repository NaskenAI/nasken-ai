"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { company } from "@/components/company";
import { usePathname } from "next/navigation";
import { audiences, services } from "@/components/servicesData";

type NavItem = {
  href: string;
  label: string;
  // Home-page section id that highlights this item while it is in view.
  section?: string;
  children?: { href: string; label: string }[];
};

const navItems: NavItem[] = [
  {
    href: "/services",
    label: "Services",
    section: "services",
    children: [
      { href: "/services#assessment", label: "Two-week technical assessment" },
      ...services.map((s) => ({ href: `/services#${s.slug}`, label: s.title })),
    ],
  },
  {
    href: "/#who-we-help",
    label: "Who we help",
    section: "who-we-help",
    children: audiences.map((a) => ({ href: `/#${a.slug}`, label: a.title })),
  },
  { href: "/#products", label: "Products", section: "products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact", section: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const ids = navItems.flatMap((i) => (i.section ? [i.section] : []));
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      if (pathname !== "/") {
        setSection(null);
        return;
      }
      // Scroll-spy: of the sections whose top has passed the navbar line, the
      // one closest to it. Nav order differs from page order, so compare
      // positions rather than taking the last match.
      let current: string | null = null;
      let best = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 140 && top > best) {
          best = top;
          current = id;
        }
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Mobile menu: close on Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: NavItem) =>
    pathname === "/"
      ? item.section !== undefined && item.section === section
      : item.href !== "/" && pathname.startsWith(item.href.split("#")[0]) &&
        !item.href.startsWith("/#");

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-ink-100 shadow-sm shadow-ink-900/5"
          : "bg-white border-b border-ink-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Logo />
            <span className="font-display text-xl font-bold tracking-tight text-ink">
              Nasken<span className="text-teal">.</span>AI
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item);
              const linkClass = `inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                active
                  ? "text-teal-600 bg-teal-50"
                  : "text-ink-600 hover:text-ink-900 hover:bg-ink-50"
              }`;
              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={linkClass}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={linkClass}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className="text-ink-400 group-hover:rotate-180 transition-transform"
                    />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all absolute left-0 top-full pt-2 z-50">
                    <ul className="w-72 bg-white rounded-2xl border border-ink-100 shadow-xl shadow-ink-900/10 p-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block px-3 py-2.5 text-sm text-ink-700 rounded-xl hover:bg-teal-50 hover:text-teal-700 transition-colors"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href={company.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-ink-800 transition-colors"
            >
              <CalendarDays size={16} />
              Book a call
            </a>
          </div>

          {/* Mobile: compact booking button and menu toggle */}
          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            <a
              href={company.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-ink text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-ink-800 transition-colors"
            >
              <CalendarDays size={14} />
              Book a call
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-ink hover:bg-ink-50"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Reading progress */}
      <div
        aria-hidden
        className="absolute left-0 bottom-0 h-0.5 bg-gradient-to-r from-teal-500 to-teal-300 origin-left transition-opacity duration-300"
        style={{ width: "100%", transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
      />

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-ink-100 bg-white max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 text-sm rounded-lg ${
                      active
                        ? "text-teal-600 bg-teal-50"
                        : "text-ink-700 hover:bg-ink-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-4 mb-1 border-l border-ink-100">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setOpen(false)}
                            className="block px-4 py-2 text-sm text-ink-500 hover:text-ink-900"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <a
              href={company.booking}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-ink text-white px-5 py-3 rounded-lg text-sm font-medium"
            >
              <CalendarDays size={16} />
              Book a call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-sm shadow-teal-500/20 group-hover:shadow-md group-hover:shadow-teal-500/30 transition-all">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 12h3l2-5 4 10 2-5h7" />
      </svg>
    </div>
  );
}

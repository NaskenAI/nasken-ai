"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X } from "lucide-react";
import { company } from "@/components/company";
import { navItems } from "@/components/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-ink-100 print:hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between gap-6 h-[72px]">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Logo />
            <span className="text-xl font-bold text-ink">Nasken.AI</span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden xl:flex items-center gap-6">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center text-[15px] transition-colors ${
                    active
                      ? "font-bold text-ink underline decoration-teal-500 decoration-2 underline-offset-8"
                      : "font-medium text-ink-600 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={company.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex min-h-11 items-center gap-2 rounded-lg border border-teal-600 px-5 text-[15px] font-semibold text-teal-700 hover:bg-teal-50 transition-colors"
          >
            <CalendarDays size={16} aria-hidden="true" />
            Book a call
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          {/* Mobile: compact booking button and menu toggle */}
          <div className="xl:hidden flex items-center gap-1.5 shrink-0">
            <a
              href={company.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg border border-teal-600 px-3 text-sm font-semibold text-teal-700"
            >
              <CalendarDays size={14} aria-hidden="true" />
              Book a call
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink hover:bg-ink-50"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="xl:hidden border-t border-ink-100 bg-white max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <nav aria-label="Main" className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-base ${
                    active
                      ? "font-bold text-ink bg-teal-50"
                      : "font-medium text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12h3l2-5 4 10 2-5h7" />
      </svg>
    </div>
  );
}

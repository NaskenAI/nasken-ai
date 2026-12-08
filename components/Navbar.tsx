"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { company, external } from "@/components/company";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const linkClass =
  "text-ink hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:underline-offset-8";

export default function Navbar() {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The menu is open only on the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  // Escape closes the menu and returns focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (href === pathname ? "page" : undefined);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper">
      <div className="container-content flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-semibold tracking-tight text-ink" onClick={close}>
          Nasken
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
          {navItems.map((i) => (
            <Link key={i.href} href={i.href} className={linkClass} aria-current={current(i.href)}>
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={company.booking} {...external} className="btn-primary px-4 py-2 text-[0.9375rem]">
            Book a call
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-ink/5"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="md:hidden border-t border-line bg-paper">
        <ul className="container-content py-2">
          {navItems.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                className={`${linkClass} block py-3 text-lg`}
                aria-current={current(i.href)}
                onClick={close}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

"use client";

import Link from "next/link";
import { Fragment, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { company } from "@/components/company";
import { navItems, type NavLink } from "@/components/siteData";

// What the Projects menu shows. The layout builds it from projectsData.ts, so
// the browser doesn't download every project page's text.
export type ProjectMenu = {
  title: string;
  text: string;
  groups: {
    title: string;
    items: { href: string; name: string; statuses: string[]; line: string }[];
  }[];
};

export default function Navbar({ projectMenu }: { projectMenu: ProjectMenu }) {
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

  // `exact` is for a page whose own pages are listed beside it.
  const mobileLink = (item: NavLink, exact = false, statuses: string[] = []) => {
    const active = exact ? pathname === item.href : isActive(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-4 py-3 text-base ${
          active ? "font-bold text-ink bg-teal-50" : "font-medium text-ink-700 hover:bg-ink-50"
        }`}
      >
        {item.label}
        <StatusTags statuses={statuses} />
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-ink-100 print:hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between gap-6 h-[72px]">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Logo />
            <span className="text-xl font-bold text-ink">Nasken</span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden xl:flex items-center gap-6">
            {navItems.map((item) =>
              "projects" in item ? (
                <NavMenu key={item.label} label={item.label} active={isActive(item.href)} wide>
                  {(close) => (
                    <ProjectPanel
                      menu={projectMenu}
                      allHref={item.href}
                      isActive={isActive}
                      close={close}
                    />
                  )}
                </NavMenu>
              ) : "children" in item ? (
                <NavMenu
                  key={item.label}
                  label={item.label}
                  active={item.children.some((l) => isActive(l.href))}
                >
                  {(close) => <LinkList links={item.children} isActive={isActive} close={close} />}
                </NavMenu>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={desktopItemClass(isActive(item.href))}
                >
                  {item.label}
                </Link>
              ),
            )}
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
            {navItems.map((item) =>
              "projects" in item ? (
                <MobileGroup key={item.label} label={item.label}>
                  {mobileLink({ href: item.href, label: "All projects" }, true)}
                  {projectMenu.groups
                    .flatMap((g) => g.items)
                    .map((p) => mobileLink({ href: p.href, label: p.name }, false, p.statuses))}
                </MobileGroup>
              ) : "children" in item ? (
                <MobileGroup key={item.label} label={item.label}>
                  {item.children.map((l) => mobileLink(l))}
                </MobileGroup>
              ) : (
                mobileLink(item)
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

const desktopItemClass = (active: boolean) =>
  `inline-flex min-h-11 items-center text-[15px] transition-colors ${
    active
      ? "font-bold text-ink underline decoration-teal-500 decoration-2 underline-offset-8"
      : "font-medium text-ink-600 hover:text-ink"
  }`;

function MobileGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="px-4 pb-1 pt-3 text-sm font-bold text-ink-500">{label}</p>
      <div className="ml-4 border-l border-ink-100 pl-2">{children}</div>
    </div>
  );
}

// Plain text inside a link, so it's read out as part of the link's name.
function StatusTags({ statuses }: { statuses: string[] }) {
  return (
    <>
      {statuses.map((s) => (
        <Fragment key={s}>
          {/* Keeps the words apart when the link is read out. */}
          <span className="sr-only">, </span>
          <span className="whitespace-nowrap rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
            {s}
          </span>
        </Fragment>
      ))}
    </>
  );
}

// A desktop nav item that opens a menu. Opens on click or the keyboard, and
// closes on Escape, a click elsewhere or when focus moves on. `wide` makes the
// panel span the header instead of sitting under its button.
function NavMenu({
  label,
  active,
  wide = false,
  children,
}: {
  label: string;
  active: boolean;
  wide?: boolean;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // A wide panel is positioned against the sticky header, not this box.
    <div
      ref={box}
      className={wide ? undefined : "relative"}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={menuId}
        className={`${desktopItemClass(active)} gap-1`}
      >
        {label}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className={`absolute left-0 top-full bg-white shadow-lg ${
          wide
            ? "right-0 max-h-[calc(100vh-72px)] overflow-y-auto border-y border-ink-100"
            : "w-max min-w-[13rem] rounded-xl border border-ink-100 p-2"
        }`}
      >
        {children(() => setOpen(false))}
      </div>
    </div>
  );
}

function LinkList({
  links,
  isActive,
  close,
}: {
  links: NavLink[];
  isActive: (href: string) => boolean;
  close: () => void;
}) {
  return (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={isActive(l.href) ? "page" : undefined}
            onClick={close}
            className={`block rounded-lg px-4 py-3 text-[15px] ${
              isActive(l.href)
                ? "bg-teal-50 font-bold text-ink"
                : "font-medium text-ink-700 hover:bg-ink-50"
            }`}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ProjectPanel({
  menu,
  allHref,
  isActive,
  close,
}: {
  menu: ProjectMenu;
  allHref: string;
  isActive: (href: string) => boolean;
  close: () => void;
}) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[15rem_1fr] gap-12 px-10 py-9">
      <div className="space-y-3">
        <p className="text-xl font-bold text-ink">{menu.title}</p>
        <p className="text-[15px] leading-relaxed text-ink-600">{menu.text}</p>
        <Link
          href={allHref}
          onClick={close}
          className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-teal-700 hover:text-teal-800"
        >
          See all projects
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-8">
        {menu.groups.map((g) => (
          <div key={g.title} role="group" aria-label={g.title}>
            <p className="px-4 pb-2 text-[13px] font-bold uppercase tracking-[0.06em] text-ink-500">
              {g.title}
            </p>
            <ul>
              {g.items.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={isActive(p.href) ? "page" : undefined}
                    onClick={close}
                    className={`block rounded-lg px-4 py-3 ${
                      isActive(p.href) ? "bg-teal-50" : "hover:bg-ink-50"
                    }`}
                  >
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-base font-bold text-ink">{p.name}</span>{" "}
                      <StatusTags statuses={p.statuses} />
                    </span>{" "}
                    <span className="mt-0.5 block text-[15px] text-ink-600">{p.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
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

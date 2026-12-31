import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company } from "@/components/company";

// Small building blocks shared by the pages. Colours come from the ink and
// teal scales in tailwind.config.ts.

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-7xl mx-auto px-6 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

// The one main call to action across the site.
export const bookingLabel = "Book a 30-minute scoping call";

const isInternal = (href: string) => href.startsWith("/") || href.startsWith("#");

// Internal links use next/link. Web links open in a new tab and say so to
// screen readers; mailto links open in place.
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (isInternal(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const newTab = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

const buttonStyles = {
  dark: "bg-ink text-white hover:bg-ink-800",
  accent: "bg-teal-400 text-ink-950 hover:bg-teal-300",
  outline: "border border-teal-600 text-teal-700 hover:bg-teal-50",
  outlineOnDark: "border border-white/25 text-white hover:bg-white/10",
};

export function ButtonLink({
  href,
  variant = "dark",
  size = "md",
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  size?: "sm" | "md";
  children: ReactNode;
}) {
  const sizing = size === "sm" ? "min-h-11 px-5 text-[15px]" : "min-h-12 px-6 text-base";
  return (
    <SmartLink
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors ${sizing} ${buttonStyles[variant]}`}
    >
      {children}
    </SmartLink>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  const Icon = isInternal(href) || href.startsWith("mailto:") ? ArrowRight : ArrowUpRight;
  return (
    <SmartLink
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-teal-700 hover:text-teal-800"
    >
      {children}
      <Icon size={16} aria-hidden="true" />
    </SmartLink>
  );
}

// `as="h2"` makes the label the section's heading without changing how it looks.
export function Eyebrow({
  children,
  onDark = false,
  as: Tag = "p",
}: {
  children: ReactNode;
  onDark?: boolean;
  as?: "p" | "h2";
}) {
  return (
    <Tag
      className={`text-[13px] font-bold uppercase tracking-[0.08em] ${
        onDark ? "text-teal-200" : "text-teal-600"
      }`}
    >
      {children}
    </Tag>
  );
}

// The eyebrow is optional, for sections whose heading says enough on its own.
export function SectionHeader({
  eyebrow,
  title,
  intro,
  link,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-3xl space-y-3">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-ink text-balance">
          {title}
        </h2>
        {intro && <p className="text-lg text-ink-500 leading-relaxed">{intro}</p>}
      </div>
      {link && <ArrowLink href={link.href}>{link.label}</ArrowLink>}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1.5 text-base text-ink-500 leading-relaxed marker:text-teal-500">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Chip({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "accent" | "neutral";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[13px] font-semibold ${
        tone === "accent"
          ? "bg-teal-50 text-teal-700"
          : "bg-white text-ink-500 ring-1 ring-inset ring-ink-200"
      }`}
    >
      {children}
    </span>
  );
}

// Label and value pairs, such as registrations. Rows with no value are left out.
export function FactList({ facts }: { facts: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-ink-100 border-y border-ink-100">
      {facts
        .filter((f) => f.value)
        .map((f) => (
          <div key={f.label} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[12rem_1fr]">
            <dt className="text-[15px] font-bold text-ink">{f.label}</dt>
            <dd className="text-base leading-relaxed text-ink-700">{f.value}</dd>
          </div>
        ))}
    </dl>
  );
}

export function SmallLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-ink-500">
      {children}
    </p>
  );
}

export function InfoItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <SmallLabel>{label}</SmallLabel>
      <div className="text-base text-ink leading-relaxed">{children}</div>
    </div>
  );
}

// A page section with main content on the left and a side card on the
// right. "tint" alternates the background so sections read as separate.
export function SplitSection({
  id,
  tint = false,
  aside,
  children,
}: {
  id?: string;
  tint?: boolean;
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-20 ${tint ? "bg-ink-50" : "bg-white"}`}>
      <Container className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 space-y-5">{children}</div>
        <aside
          className={`lg:col-span-5 rounded-xl border border-ink-100 p-7 space-y-5 ${
            tint ? "bg-white" : "bg-ink-50"
          }`}
        >
          {aside}
        </aside>
      </Container>
    </section>
  );
}

export function CtaBand({
  title,
  text = "Pick a time that suits you, or email us. We reply within 1–2 business days.",
  primary = { href: company.booking, label: bookingLabel },
  secondary,
}: {
  title: string;
  text?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-ink-900 text-white">
      <Container className="py-20 flex flex-col items-center gap-5 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-balance">
          {title}
        </h2>
        <p className="max-w-2xl text-lg text-ink-200 leading-relaxed">{text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href={primary.href} variant="accent">
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="outlineOnDark">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}

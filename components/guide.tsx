import { Download } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import PageHeader from "@/components/PageHeader";
import { articles, formatDate, founder } from "@/components/siteData";
import { ArrowLink, Container, CtaBand, SmallLabel, SmartLink } from "@/components/ui";

// Building blocks shared by the guides under app/resources/.

export const listClass = "list-disc space-y-2 pl-6 marker:text-teal-500";

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-ink">
      {children}
    </h2>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
    >
      {children}
    </SmartLink>
  );
}

// A small line listing the sources for a section and when they were checked.
export function Sources({
  items,
  checked,
}: {
  items: { label: string; href: string }[];
  checked: string;
}) {
  return (
    <p className="text-sm text-ink-500 leading-relaxed">
      Sources:{" "}
      {items.map((s, i) => (
        <Fragment key={s.href}>
          {i > 0 && "; "}
          <TextLink href={s.href}>{s.label}</TextLink>
        </Fragment>
      ))}
      . {checked}
    </p>
  );
}

// A plain link, not next/link: this is a file, not a page.
export function DownloadButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      download
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-ink px-6 text-base font-semibold text-white transition-colors hover:bg-ink-800"
    >
      <Download size={18} aria-hidden="true" />
      {label}
    </a>
  );
}

const findItem = (path: string) => articles.find((r) => r.href === path);

// Who wrote the guide, and when it was published and last reviewed.
function Byline({ path }: { path: string }) {
  const item = findItem(path);
  if (!item) return null;
  return (
    <p className="border-b border-ink-100 pb-6 text-[15px] leading-relaxed text-ink-500">
      By <TextLink href="/about">{founder.byline}</TextLink>
      <br />
      Published {formatDate(item.published)} · Last reviewed {formatDate(item.lastReviewed)}
    </p>
  );
}

// Tells search engines what the page is about. The details come from the page's
// entry in siteData.ts.
function ArticleJsonLd({ path }: { path: string }) {
  const item = findItem(path);
  if (!item) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.description,
    datePublished: item.published,
    dateModified: item.lastReviewed,
    author: { "@type": "Person", name: founder.name, url: "https://www.nasken.ai/about" },
    mainEntityOfPage: `https://www.nasken.ai${path}`,
    publisher: {
      "@type": "Organization",
      name: "Nasken",
      url: "https://www.nasken.ai",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Shown at the end of every guide and question page.
function Disclaimer() {
  return (
    <div className="space-y-2 rounded-xl border border-ink-200 bg-ink-50 px-6 py-5 text-[15px] leading-relaxed text-ink-700">
      <h2 className="font-bold text-ink">Please note</h2>
      <p>
        General info only—not legal, medical, or compliance advice. Consult a qualified
        professional. <TextLink href="/terms">Terms of Service</TextLink> apply.
      </p>
    </div>
  );
}

// A cell that covers more than one column.
export type SpanCell = { text: string; span: number };

const isSpan = (cell: unknown): cell is SpanCell =>
  typeof cell === "object" && cell !== null && "span" in cell;

// The first cell of each row is its heading. Tables with three or more columns
// scroll sideways on phones instead of stretching the page. Set `compact` when
// the cells are short, such as numbers, so the whole table fits on a phone.
export function GuideTable({
  head,
  rows,
  compact = false,
  label,
}: {
  head: string[];
  rows: (ReactNode | SpanCell)[][];
  compact?: boolean;
  // Names the table for screen readers. Set it when a page repeats a `head`.
  label?: string;
}) {
  const pad = compact ? "px-2.5 py-3 sm:px-5" : "px-5 py-3";
  return (
    // Focusable, so people using a keyboard can scroll it sideways. `relative`
    // keeps the links' hidden "opens in a new tab" text inside the scroll area.
    <div
      className="relative overflow-x-auto rounded-xl border border-ink-100"
      role="region"
      aria-label={`Table: ${label ?? head.join(", ")}`}
      tabIndex={0}
    >
      <table
        className={`w-full text-left text-[15px] ${
          head.length > 2 && !compact ? "min-w-[640px]" : ""
        }`}
      >
        <thead className="bg-ink-50 text-ink">
          <tr>
            {head.map((h) =>
              h ? (
                <th key={h} scope="col" className={`${pad} font-bold`}>
                  {h}
                </th>
              ) : (
                <td key="corner" className={pad} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], i) => (
            <tr key={i} className="border-t border-ink-100 align-top">
              <th scope="row" className={`${pad} font-semibold text-ink`}>
                {first as ReactNode}
              </th>
              {rest.map((cell, j) =>
                isSpan(cell) ? (
                  <td key={j} colSpan={cell.span} className={pad}>
                    {cell.text}
                  </td>
                ) : (
                  <td key={j} className={pad}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The article on the left, and a download card that stays in view on the right
// (on phones, the card comes first).
export function GuideLayout({
  path,
  children,
  card,
}: {
  // The page's own path, as listed in siteData.ts.
  path: string;
  children: ReactNode;
  card: {
    title: string;
    text: string;
    href: string;
    button: string;
    // When it was written, for our own records. Not shown on the page.
    date: string;
    dateLabel: string;
  };
}) {
  return (
    <section className="py-14 md:py-16">
      <ArticleJsonLd path={path} />
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <article className="min-w-0 space-y-12 text-[17px] leading-relaxed text-ink-700 lg:col-span-8">
          <Byline path={path} />
          {children}
          <Disclaimer />
        </article>

        <aside className="order-first space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:sticky lg:top-24 lg:order-none lg:col-span-4">
          <SmallLabel>Free template</SmallLabel>
          <p className="text-lg font-bold text-ink">{card.title}</p>
          <p className="text-[15px] leading-relaxed text-ink-500">{card.text}</p>
          <DownloadButton href={card.href} label={card.button} />
        </aside>
      </Container>
    </section>
  );
}

// One plain question, with the short answer under the title. The card on the
// right links to related pages.
export function QuestionLayout({
  path,
  title,
  shortAnswer,
  related,
  cta,
  children,
}: {
  // The page's own path, as listed in siteData.ts.
  path: string;
  title: string;
  shortAnswer: string;
  related: { href: string; label: string }[];
  cta: string;
  children: ReactNode;
}) {
  return (
    <>
      <ArticleJsonLd path={path} />
      <PageHeader eyebrow="Common questions" title={title} description={shortAnswer} />

      <section className="py-14 md:py-16">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <article className="min-w-0 space-y-12 text-[17px] leading-relaxed text-ink-700 lg:col-span-8">
            <Byline path={path} />
            {children}
            <Disclaimer />
          </article>

          <aside className="rounded-xl border border-ink-100 bg-ink-50 p-7 lg:sticky lg:top-24 lg:col-span-4">
            <SmallLabel>Related</SmallLabel>
            <div className="flex flex-col items-start pt-1">
              {related.map((r) => (
                <ArrowLink key={r.href} href={r.href}>
                  {r.label}
                </ArrowLink>
              ))}
            </div>
          </aside>
        </Container>
      </section>

      <CtaBand
        title={cta}
      />
    </>
  );
}

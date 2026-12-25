import { Download } from "lucide-react";
import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { formatDate, guides, questions } from "@/components/resourcesData";
import { founder } from "@/components/siteData";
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

const findItem = (path: string) =>
  [...guides, ...questions].find((r) => r.href === path);

// Tells search engines who wrote the page and when. The details come from the
// page's entry in resourcesData.ts.
function ArticleJsonLd({ path }: { path: string }) {
  const item = findItem(path);
  if (!item) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.summary,
    datePublished: item.date,
    mainEntityOfPage: `https://www.nasken.ai${path}`,
    author: { "@type": "Person", name: founder.name, url: founder.linkedin },
    publisher: {
      "@type": "Organization",
      name: "Nasken AI",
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
        This page is general information. It is not legal, medical or compliance advice, and
        reading it does not make you a client of Nasken. Nasken is not a law firm.
      </p>
      <p>
        Laws, rules and products change, and we may not have updated this page. Check the
        official sources we link to, and ask a qualified lawyer or other professional about
        your own situation before you act. Our{" "}
        <TextLink href="/terms">terms of service</TextLink> also apply.
      </p>
    </div>
  );
}

// The first cell of each row is its heading. Tables with three or more columns
// scroll sideways on phones instead of stretching the page. Set `compact` when
// the cells are short, such as numbers, so the whole table fits on a phone.
export function GuideTable({
  head,
  rows,
  compact = false,
}: {
  head: string[];
  rows: ReactNode[][];
  compact?: boolean;
}) {
  const pad = compact ? "px-2.5 py-3 sm:px-5" : "px-5 py-3";
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-100">
      <table
        className={`w-full text-left text-[15px] ${
          head.length > 2 && !compact ? "min-w-[640px]" : ""
        }`}
      >
        <thead className="bg-ink-50 text-ink">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className={`${pad} font-bold`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], i) => (
            <tr key={i} className="border-t border-ink-100 align-top">
              <th scope="row" className={`${pad} font-semibold text-ink`}>
                {first}
              </th>
              {rest.map((cell, j) => (
                <td key={j} className={pad}>
                  {cell}
                </td>
              ))}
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
  // The page's own path, as listed in resourcesData.ts.
  path: string;
  children: ReactNode;
  card: {
    title: string;
    text: string;
    href: string;
    button: string;
    // ISO date and the same date in words.
    date: string;
    dateLabel: string;
  };
}) {
  return (
    <section className="py-14 md:py-16">
      <ArticleJsonLd path={path} />
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <article className="min-w-0 space-y-12 text-[17px] leading-relaxed text-ink-700 lg:col-span-8">
          {children}
          <Disclaimer />
        </article>

        <aside className="order-first space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:sticky lg:top-24 lg:order-none lg:col-span-4">
          <SmallLabel>Free template</SmallLabel>
          <p className="text-lg font-bold text-ink">{card.title}</p>
          <p className="text-[15px] leading-relaxed text-ink-500">{card.text}</p>
          <DownloadButton href={card.href} label={card.button} />
          <p className="text-sm text-ink-500">
            By{" "}
            <TextLink href={founder.linkedin}>{founder.name}</TextLink>, {founder.role},
            IEEE Senior Member. Published{" "}
            <time dateTime={card.date}>{card.dateLabel}</time>
          </p>
          <p className="text-sm text-ink-500">General information, not legal advice.</p>
        </aside>
      </Container>
    </section>
  );
}

// One plain question, with the short answer under the title. The card on the
// right says who wrote it and links to related pages.
export function QuestionLayout({
  path,
  title,
  shortAnswer,
  related,
  cta,
  children,
}: {
  // The page's own path, as listed in resourcesData.ts.
  path: string;
  title: string;
  shortAnswer: string;
  related: { href: string; label: string }[];
  cta: string;
  children: ReactNode;
}) {
  const date = findItem(path)?.date;

  return (
    <>
      <ArticleJsonLd path={path} />
      <PageHeader eyebrow="Common questions" title={title} description={shortAnswer} />

      <section className="py-14 md:py-16">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <article className="min-w-0 space-y-12 text-[17px] leading-relaxed text-ink-700 lg:col-span-8">
            {children}
            <Disclaimer />
          </article>

          <aside className="space-y-6 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:sticky lg:top-24 lg:col-span-4">
            <div className="space-y-2">
              <SmallLabel>Written by</SmallLabel>
              <p className="text-lg font-bold text-ink">
                {founder.name}, {founder.role} of Nasken
              </p>
              <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink-500 marker:text-teal-500">
                {founder.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <ArrowLink href={founder.linkedin}>LinkedIn profile</ArrowLink>
              {date && (
                <p className="text-sm text-ink-500">
                  Published <time dateTime={date}>{formatDate(date)}</time>
                </p>
              )}
              <p className="text-sm text-ink-500">General information, not legal advice.</p>
            </div>
            <div className="border-t border-ink-100 pt-5">
              <SmallLabel>Related</SmallLabel>
              <div className="flex flex-col items-start pt-1">
                {related.map((r) => (
                  <ArrowLink key={r.href} href={r.href}>
                    {r.label}
                  </ArrowLink>
                ))}
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <CtaBand
        title={cta}
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { Container, SmallLabel, SmartLink } from "@/components/ui";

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

// The first cell of each row is its heading. Wide tables scroll sideways on
// phones instead of stretching the page.
export function GuideTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-100">
      <table className="w-full min-w-[640px] text-left text-[15px]">
        <thead className="bg-ink-50 text-ink">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], i) => (
            <tr key={i} className="border-t border-ink-100 align-top">
              <th scope="row" className="px-5 py-3 font-semibold text-ink">
                {first}
              </th>
              {rest.map((cell, j) => (
                <td key={j} className="px-5 py-3">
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
  children,
  card,
}: {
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
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <article className="min-w-0 space-y-12 text-[17px] leading-relaxed text-ink-700 lg:col-span-8">
          {children}
        </article>

        <aside className="order-first space-y-4 rounded-xl border border-ink-100 bg-ink-50 p-7 lg:sticky lg:top-24 lg:order-none lg:col-span-4">
          <SmallLabel>Free template</SmallLabel>
          <p className="text-lg font-bold text-ink">{card.title}</p>
          <p className="text-[15px] leading-relaxed text-ink-500">{card.text}</p>
          <DownloadButton href={card.href} label={card.button} />
          <p className="text-sm text-ink-500">
            Published <time dateTime={card.date}>{card.dateLabel}</time>
          </p>
        </aside>
      </Container>
    </section>
  );
}

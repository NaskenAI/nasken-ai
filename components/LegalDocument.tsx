import { ReactNode } from "react";

interface LegalDocumentProps {
  lastUpdated: string;
  children: ReactNode;
}

// Body of the privacy policy and terms pages: one readable column, with
// headings, paragraphs, lists and links styled here rather than per page.
export default function LegalDocument({ lastUpdated, children }: LegalDocumentProps) {
  return (
    <section className="container-content py-10 sm:py-12">
      <article className="max-w-prose text-ink-muted [&_h2]:mt-10 [&_h2]:mb-1 [&_h2]:text-[1.25rem] [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:pl-1 [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-ink">
        <p className="!mt-0 text-sm">Last updated: {lastUpdated}</p>
        {children}
      </article>
    </section>
  );
}

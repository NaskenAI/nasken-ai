import { ReactNode } from "react";

interface LegalDocumentProps {
  lastUpdated: string;
  children: ReactNode;
}

// Body of the privacy policy and terms pages: one readable column, with
// headings, paragraphs, lists and links styled here rather than per page.
export default function LegalDocument({
  lastUpdated,
  children,
}: LegalDocumentProps) {
  return (
    <section className="py-12 md:py-16">
      <article className="max-w-3xl mx-auto px-6 lg:px-10 text-ink-600 leading-relaxed [&_h2]:font-display [&_h2]:text-xl md:[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_h2]:mt-12 [&_h2]:mb-1 [&_h2]:scroll-mt-28 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:pl-1 [&_a]:text-teal-600 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-teal-700 [&_strong]:font-semibold [&_strong]:text-ink">
        <p className="!mt-0 text-sm text-ink-400">Last updated: {lastUpdated}</p>
        {children}
      </article>
    </section>
  );
}

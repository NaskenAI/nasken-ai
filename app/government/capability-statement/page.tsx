import { Download } from "lucide-react";
import { company } from "@/components/company";
import { pageMetadata } from "@/components/seo";
import {
  competencies,
  credentials,
  differentiators,
  founder,
  partnerPrograms,
  projects,
  registrations,
} from "@/components/siteData";
import { ArrowLink, Container } from "@/components/ui";

// Prints on one US Letter page. The PDF is a print of this page: after a
// change to the facts, run `npm run build && npm run start`, then print the
// page to PDF and save it over the file below.
const pdfHref = "/nasken-capability-statement.pdf";

export const metadata = pageMetadata({
  title: "Capability Statement | Nasken",
  description:
    "One-page capability statement for Nasken Inc.: core competencies, differentiators, past performance, registrations and contact details.",
  path: "/government/capability-statement",
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2 print:space-y-1">
      <h2 className="border-b-2 border-teal-500 pb-1 text-lg font-extrabold text-ink print:text-[11pt]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-teal-500 print:space-y-0.5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function CapabilityStatementPage() {
  return (
    <Container className="py-12 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <ArrowLink href="/government">For government and prime contractors</ArrowLink>
        <a
          href={pdfHref}
          download
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-ink px-6 font-semibold text-white hover:bg-ink-800"
        >
          <Download size={18} aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <article className="space-y-7 rounded-xl border border-ink-100 bg-white p-7 text-[15px] leading-relaxed text-ink-700 md:p-10 print:space-y-4 print:border-0 print:p-0 print:text-[9.5pt] print:leading-snug">
        <header className="space-y-2 print:space-y-1">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-teal-600 print:text-[9pt]">
            Capability statement
          </p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink print:text-[22pt]">
            {company.legalName}
          </h1>
          <p className="max-w-3xl text-lg print:max-w-none print:text-[10pt] print:leading-snug">
            AI and data engineering for healthcare and public health. Based in Boston.{" "}
            {company.serviceArea}.
          </p>
        </header>

        <div className="grid gap-7 md:grid-cols-2 print:grid-cols-2 print:gap-x-8 print:gap-y-4">
          <Block title="Core competencies">
            <List items={competencies} />
          </Block>
          <Block title="Differentiators">
            <List items={differentiators} />
          </Block>
          <Block title="Past performance">
            <p>Small projects, each live and in daily use:</p>
            <List items={projects.map((p) => p.title)} />
          </Block>
          <Block title="Company data">
            <dl className="space-y-1 print:space-y-0.5">
              {registrations
                .filter((r) => r.value)
                .map((r) => (
                  <div key={r.label}>
                    <dt className="inline font-bold text-ink">{r.label}:</dt>{" "}
                    <dd className="inline">{r.value}</dd>
                  </div>
                ))}
            </dl>
          </Block>
          <Block title="Leadership">
            <p className="font-bold text-ink">
              {founder.name}, {founder.role}
            </p>
            <List items={credentials.map((c) => c.text)} />
          </Block>
          <div className="space-y-7 print:space-y-4">
            <Block title="Partner programs">
              <List items={partnerPrograms} />
            </Block>
            <Block title="Contact">
              <p>
                {founder.name}
                <br />
                <a
                  href={`mailto:${company.contractEmail}`}
                  className="text-teal-700 underline underline-offset-2"
                >
                  {company.contractEmail}
                </a>
                {company.phone && (
                  <>
                    <br />
                    {company.phone}
                  </>
                )}
                <br />
                www.nasken.ai/government
              </p>
            </Block>
          </div>
        </div>
      </article>
    </Container>
  );
}

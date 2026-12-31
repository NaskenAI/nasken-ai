import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import ServicesSection from "@/components/ServicesSection";
import { shareImage } from "@/components/seo";
import { ArrowLink, Container, CtaBand, SectionHeader } from "@/components/ui";

const title = "Healthcare AI Consulting in Boston — Nasken AI";

const description =
  "Boston-based healthcare AI consulting for Massachusetts providers, health tech companies and health insurers: AI governance, document automation and FHIR.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.nasken.ai/boston" },
  openGraph: {
    title,
    description,
    url: "https://www.nasken.ai/boston",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

// Each entry was checked against the linked official source in December 2026.
// Recheck before editing: list only rules that are in force, not pending bills.
const rules = [
  {
    who: "Health insurers",
    title: "Division of Insurance Bulletin 2024-10",
    text: "Issued in December 2024. It reminds licensed insurers that insurance law applies to decisions supported by AI, and describes the documentation the Division may ask for in an investigation or examination.",
    help: "We build the AI inventory, controls and review records, and map them to the bulletin.",
    guide: {
      label: "Free AI inventory template",
      href: "/resources/ai-inventory-template",
    },
    source: {
      label: "Read the bulletin",
      href: "https://www.mass.gov/doc/bulletin-2024-10-the-use-of-artificial-intelligence-systems-in-insurance-issued-december-9-2024/download",
    },
  },
  {
    who: "Everyone building or using AI",
    title: "Attorney General's AI advisory",
    text: "Issued in April 2024. It says existing state consumer protection, anti-discrimination and data security laws apply to AI, for the organizations that use it as well as those that build it.",
    help: "We record which AI tools touch personal information, what they decide and who reviews the output.",
    source: {
      label: "Read the advisory",
      href: "https://www.mass.gov/doc/ago-ai-advisory-41624/download",
    },
  },
  {
    who: "Medicare Advantage and Medicaid plans",
    title: "Federal rule CMS-0057-F",
    text: "The rule requires prior authorization and data-sharing APIs. The compliance date for Medicare Advantage plans is January 1, 2027. For Medicaid managed care plans, it is the first rating period starting on or after that day.",
    help: "We build and test the FHIR interfaces, and report on the quality of the data behind them.",
    guide: {
      label: "Your dates and a free checklist",
      href: "/resources/cms-0057-f-deadlines",
    },
    source: {
      label: "Read the CMS summary",
      href: "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f",
    },
  },
];

export default function BostonPage() {
  return (
    <>
      <PageHeader
        eyebrow="Boston, Massachusetts"
        title="Healthcare AI consulting in Boston and across Massachusetts"
        description="Nasken is a Boston-based AI and data engineering firm focused on healthcare and public health. We also take on software and AI projects outside healthcare. We help Massachusetts providers, health tech companies and health insurers choose, build and govern AI. We also work with clients anywhere in the US."
      />

      {/* Rules */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="What applies here"
            title="Rules that already affect healthcare AI in Massachusetts"
            intro="These are general summaries, not legal advice. Each one links to the official source."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {rules.map((r) => (
              <div
                key={r.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <p className="text-[13px] font-semibold text-ink-500">{r.who}</p>
                <h3 className="text-xl font-bold text-ink">{r.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{r.text}</p>
                <p className="text-base text-ink-700 leading-relaxed">
                  <strong className="text-ink">How we help:</strong> {r.help}
                </p>
                <div className="mt-auto flex flex-col items-start">
                  {r.guide && <ArrowLink href={r.guide.href}>{r.guide.label}</ArrowLink>}
                  <ArrowLink href={r.source.href}>{r.source.label}</ArrowLink>
                </div>
              </div>
            ))}
          </div>
          <ArrowLink href="/new-england">Elsewhere in New England</ArrowLink>
        </Container>
      </section>

      <ServicesSection
        title="What our healthcare AI engineers do"
        rural={{
          lead: "Rural Massachusetts:",
          text: "we scope and price work to fit small hospital and clinic teams, and our guides and open-source tools are free to use.",
        }}
      />

      <CtaBand
        title="Tell us the outcome you need."
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import { company } from "@/components/company";
import { Sources } from "@/components/guide";
import { shareImage } from "@/components/seo";
import { ArrowLink, Container, CtaBand, SectionHeader, SmallLabel } from "@/components/ui";

const title = "Healthcare AI Consulting in New England — Nasken AI";

const description =
  "AI consulting for healthcare providers, health tech companies and insurers in Connecticut, Maine, Massachusetts, New Hampshire, Rhode Island and Vermont.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.nasken.ai/new-england" },
  openGraph: {
    title,
    description,
    url: "https://www.nasken.ai/new-england",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

type StateCard = {
  state: string;
  // Omit a line that doesn't apply, and the card leaves out its label too.
  insurers?: string;
  exchange?: string;
  rural?: string;
  link?: { label: string; href: string };
};

// Each entry was checked against the linked source in December 2026.
// Recheck before editing: list only rules that are in force, not pending bills.
const states: StateCard[] = [
  {
    state: "Connecticut",
    insurers:
      "Connecticut adopted the NAIC model bulletin as Bulletin MC-25 in February 2024. Insurers based in Connecticut also file an annual AI certification.",
    exchange:
      "Connie, the statewide health information exchange, has operated since May 2021.",
    rural:
      'Connecticut\'s Rural Health Transformation plan includes a "Data & Technology" initiative covering interoperability, health information exchange and telehealth.',
  },
  {
    state: "Maine",
    exchange: "HealthInfoNet is Maine's statewide health information exchange.",
    rural:
      "CMS lists Maine among the states whose first-year plans include remote patient monitoring and health information exchange.",
  },
  {
    state: "Massachusetts",
    insurers:
      "Massachusetts adopted the NAIC model bulletin as Bulletin 2024-10 in December 2024.",
    link: { label: "Healthcare AI in Boston", href: "/boston" },
  },
  {
    state: "New Hampshire",
    insurers:
      "New Hampshire adopted the NAIC model bulletin in February 2024 (Docket INS 24-011-AB).",
    rural:
      'New Hampshire\'s plan includes a "Rural Health Technology Initiative" covering telehealth, AI tools, interoperability and cybersecurity.',
  },
  {
    state: "Rhode Island",
    insurers:
      "Rhode Island adopted the NAIC model bulletin as Insurance Bulletin 2024-03 in March 2024.",
    rural:
      "Rhode Island's plan includes hospital-at-home care with remote monitoring, and technology modernization, including grants for health IT infrastructure.",
  },
  {
    state: "Vermont",
    insurers:
      "Vermont adopted the NAIC model bulletin as Insurance Bulletin 229 in March 2024.",
    exchange:
      "VITL operates the Vermont Health Information Exchange under state law.",
    rural:
      "Vermont is funding grants for rural providers to adopt AI scribe and transcription tools, alongside telehealth, eConsults and remote patient monitoring.",
  },
];

const sources = [
  {
    label: "NAIC: implementation of the AI model bulletin (status December 3, 2026)",
    href: "https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf",
  },
  {
    label: "Connecticut Insurance Department: Bulletin MC-25 (PDF)",
    href: "https://portal.ct.gov/cid/-/media/CID/1_Bulletins/Bulletin-MC-25.pdf",
  },
  {
    label: "Connecticut Office of Health Strategy: Connie begins operations, May 2021",
    href: "https://portal.ct.gov/OHS/Press-Room/Press-Releases/2021-Press-Releases/Connie-Commencement-Launch",
  },
  { label: "HealthInfoNet", href: "https://hinfonet.org/" },
  {
    label: "VITL: about the Vermont Health Information Exchange",
    href: "https://vitl.net/about-the-vhie/",
  },
  {
    label: "CMS: state plan summaries (PDF)",
    href: "https://www.cms.gov/files/document/rht-program-state-provided-abstracts.pdf",
  },
  {
    label: "CMS: states' technology activities, September 2026 (PDF)",
    href: "https://www.medicaid.gov/resources-for-states/rural-health/rhtp-resources/RHTP_Focus_Areas_06_Technology.pdf",
  },
];

export default function NewEnglandPage() {
  return (
    <>
      <PageHeader
        eyebrow="New England"
        title="Healthcare AI consulting across New England"
        description="Nasken is a Boston-based AI and data engineering firm focused on healthcare and public health. We also take on software and AI projects outside healthcare. We help providers, health tech companies and health insurers across New England choose, build and govern AI. We also work with clients anywhere in the US."
      />

      {/* State by state */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <div className="space-y-4">
            <SectionHeader
              title="What's different in each state"
              intro="The same AI tool can face different insurance rules, data networks and rural health funding in each state. Here's what applies where."
            />
            <p className="max-w-3xl text-sm text-ink-500 leading-relaxed">
              The NAIC model bulletin is a template state insurance regulators use to set
              out what they expect when insurers use AI, starting with a written program
              for how AI is used and controlled.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {states.map((s) => {
              const lines = [
                { label: "Insurers' AI rules", text: s.insurers },
                { label: "Health information exchange", text: s.exchange },
                { label: "Rural health plan", text: s.rural },
              ].filter((l) => l.text);
              return (
                <div
                  key={s.state}
                  className="flex flex-col gap-4 rounded-xl border border-ink-100 bg-white p-7"
                >
                  <h3 className="text-xl font-bold text-ink">{s.state}</h3>
                  {lines.map((l) => (
                    <div key={l.label} className="space-y-1">
                      <SmallLabel>{l.label}</SmallLabel>
                      <p className="text-base text-ink-700 leading-relaxed">{l.text}</p>
                    </div>
                  ))}
                  {s.link && (
                    <div className="mt-auto">
                      <ArrowLink href={s.link.href}>{s.link.label}</ArrowLink>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="max-w-3xl">
            <Sources items={sources} checked="Last checked December 28, 2026." />
          </div>
        </Container>
      </section>

      <ServicesSection
        title="What we do across New England"
        rural={{
          lead: "Rural hospitals and clinics:",
          text: "we scope and price work to fit small teams, and our guides and open-source tools are free to use.",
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

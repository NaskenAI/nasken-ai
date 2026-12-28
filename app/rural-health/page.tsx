import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { guides, questions } from "@/components/resourcesData";
import { ruralCommitments, ruralHealth } from "@/components/siteData";
import {
  ArrowLink,
  Chip,
  Container,
  CtaBand,
  SectionHeader,
} from "@/components/ui";

const { title, description } = ruralHealth.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.nasken.ai/rural-health" },
  openGraph: {
    title,
    description,
    url: "https://www.nasken.ai/rural-health",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function RuralHealthPage() {
  const resources = [...guides, ...questions];
  const ruralGuides = ruralHealth.guides.hrefs.flatMap(
    (href) => resources.find((r) => r.href === href) ?? [],
  );

  return (
    <>
      <PageHeader
        eyebrow={ruralHealth.eyebrow}
        title={ruralHealth.title}
        description={ruralHealth.intro}
      />

      {/* What we're working on */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.work.title} />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralHealth.work.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <div className="flex flex-wrap gap-2">
                  {item.statuses.map((status) => (
                    <Chip key={status}>{status}</Chip>
                  ))}
                </div>
                <h3 className="text-[21px] font-bold text-ink">{item.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{item.text}</p>
                {item.links && (
                  <div className="mt-auto flex flex-col items-start">
                    {item.links.map((l) => (
                      <ArrowLink key={l.href} href={l.href}>
                        {l.label}
                      </ArrowLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our commitment */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.commitmentTitle} />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralCommitments.map((c) => (
              <div
                key={c.title}
                className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-[19px] font-bold text-ink">{c.title}</h3>
                <p className="text-[15px] text-ink-500 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Free guides */}
      {ruralGuides.length > 0 && (
        <section className="py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader title={ruralHealth.guides.title} />
            <ul className="grid md:grid-cols-2 gap-x-10 border-t border-ink-100">
              {ruralGuides.map((g) => (
                <li key={g.href} className="border-b border-ink-100 py-3">
                  <ArrowLink href={g.href}>{g.title}</ArrowLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* State rural health programs */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container>
          <SectionHeader
            title={ruralHealth.statePrograms.title}
            intro={ruralHealth.statePrograms.text}
          />
        </Container>
      </section>

      <CtaBand
        title={ruralHealth.cta.title}
        text={ruralHealth.cta.text}
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

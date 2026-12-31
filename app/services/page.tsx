import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import AgencyQuestions from "@/components/AgencyQuestions";
import PageHeader from "@/components/PageHeader";
import WorkDelivered from "@/components/WorkDelivered";
import { company } from "@/components/company";
import { services } from "@/components/servicesData";
import { engagementModels, teamStatement } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  Container,
  CtaBand,
  Eyebrow,
  InfoItem,
  SmallLabel,
  SplitSection,
} from "@/components/ui";

// Names only the published services. Update if a service is published.
const description =
  "Three services for healthcare and health insurance: AI readiness and governance, workflow and document automation, and FHIR data engineering.";

export const metadata: Metadata = {
  title: "Healthcare AI Governance, Automation and FHIR — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/services" },
  openGraph: {
    title: "Healthcare AI Governance, Automation and FHIR — Nasken AI",
    description,
    url: "https://www.nasken.ai/services",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Three services for healthcare and health insurance"
        description="Each service starts with a defined first step and a result agreed before work begins. Where we have published work you can inspect, it's linked. We work with clients in any US state."
        links={services.map((s) => ({ href: `#${s.slug}`, label: s.title }))}
      />

      {services.map((s, i) => (
        <SplitSection
          key={s.slug}
          id={s.slug}
          tint={i % 2 === 1}
          aside={
            <>
              <InfoItem label="Who it's for">{s.whoFor}</InfoItem>
              <InfoItem label="Typical engagement">{s.typicalEngagement}</InfoItem>
              {s.example && (
                <div className="space-y-1 border-t border-ink-100 pt-5">
                  <SmallLabel>Example</SmallLabel>
                  <p className="text-lg font-bold text-ink">{s.example.name}</p>
                  <p className="text-[15px] text-ink-500 leading-relaxed">{s.example.note}</p>
                  {s.example.href && (
                    <ArrowLink href={s.example.href}>
                      {s.example.href.includes("github.com") ? "View on GitHub" : "View the example"}
                    </ArrowLink>
                  )}
                </div>
              )}
            </>
          }
        >
          <p className="text-sm font-bold text-teal-700">{String(i + 1).padStart(2, "0")}</p>
          <h2 className="font-display text-3xl md:text-[34px] font-extrabold tracking-tight text-ink">
            {s.title}
          </h2>
          <p className="text-lg text-ink-700 leading-relaxed">{s.intro}</p>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 pt-1">
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold tracking-[0.06em] text-ink">WHAT WE DO</h3>
              <BulletList items={s.whatWeDo} />
            </div>
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold tracking-[0.06em] text-ink">WHAT YOU GET</h3>
              <BulletList items={s.whatYouGet} />
            </div>
          </div>
        </SplitSection>
      ))}

      {/* Engagement models and data handling */}
      <section
        id="engagement"
        className={`scroll-mt-24 py-16 md:py-20 ${services.length % 2 === 1 ? "bg-ink-50" : "bg-white"}`}
      >
        <Container className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-5">
            <Eyebrow>Ways to work with us</Eyebrow>
            <dl className="divide-y divide-ink-200">
              {engagementModels.map((m) => (
                <div key={m.title} className="py-4 first:pt-0 space-y-1">
                  <dt className="text-lg font-bold text-ink">{m.title}</dt>
                  <dd className="text-[15px] text-ink-500 leading-relaxed">{m.text}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[15px] text-ink-700 leading-relaxed">{teamStatement}</p>
            <ArrowLink href="/assessment">About the two-week assessment</ArrowLink>
          </div>
          <div className="lg:col-span-5 rounded-xl border border-ink-100 bg-white p-7 space-y-4">
            <h2 className="text-2xl font-extrabold text-ink">How we handle your data</h2>
            <p className="text-[15px] text-ink-500 leading-relaxed">
              Where client data is kept, who can reach it, the agreements we sign and who owns
              the code are all on one page.
            </p>
            <ArrowLink href="/security">Security and data</ArrowLink>
          </div>
        </Container>
      </section>

      <WorkDelivered />

      <AgencyQuestions tint />

      <CtaBand
        title="Not sure which service fits?"
        text="Start with the two-week assessment. It tells you where AI will pay off and what to fix first."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

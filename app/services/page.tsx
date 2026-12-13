import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HeartPulse, Hospital, Mail, type LucideIcon } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import {
  audiences,
  engagementModels,
  serviceTitle,
} from "@/components/servicesData";
import { company } from "@/components/company";
import ServiceBlocks from "@/components/ServiceBlocks";

// Names only the published services. Update if a service is published.
const description =
  "AI and data engineering for healthcare organisations and health insurers: AI readiness and governance, workflow and document automation, and data engineering and FHIR integration.";

export const metadata: Metadata = {
  title: "Services — Nasken AI",
  description,
  alternates: {
    canonical: "https://www.nasken.ai/services",
  },
  openGraph: {
    title: "Services — Nasken AI",
    description,
    url: "https://www.nasken.ai/services",
    siteName: "Nasken AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Nasken AI",
    description,
  },
};

const audienceIcons: Record<string, LucideIcon> = {
  providers: Hospital,
  "health-tech": HeartPulse,
  "health-plans": Building2,
};

const steps = [
  {
    title: "Scoping call",
    description:
      "We agree what to review, who we should talk to, and the fixed fee.",
  },
  {
    title: "Review",
    description:
      "Two to four weeks with access to the relevant systems and documents, plus short conversations with your team.",
  },
  {
    title: "Report and walkthrough",
    description:
      "You get the written report and a call to go through it. You can carry out the plan with us or with your own team.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            AI and data engineering for{" "}
            <span className="text-teal-700">healthcare</span>
          </>
        }
        description="We work with healthcare organisations and health insurers that need AI built and run responsibly."
      />

      {/* Service lines */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-sm text-teal-700 font-semibold mb-4">
              What we do
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Our service lines
            </h2>
          </div>
          <ServiceBlocks />
        </div>
      </section>

      {/* Who we work with */}
      <section
        id="who-we-work-with"
        className="scroll-mt-24 py-16 md:py-24 bg-ink-50/40 border-y border-ink-100"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm text-teal-700 font-semibold mb-4">
              Who we work with
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Providers, health tech companies and health plans
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            {audiences.map((a) => {
              const Icon = audienceIcons[a.slug];
              return (
                <article
                  key={a.slug}
                  className="bg-white border border-ink-100 rounded-md p-7"
                >
                  <Icon size={20} className="text-teal-700 mb-5" strokeWidth={1.8} aria-hidden="true" />
                  <p className="text-sm text-ink-500 font-semibold">{a.eyebrow}</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink">
                    {a.title}
                  </h3>

                  <h4 className="mt-5 mb-2 text-sm text-ink-500 font-semibold">
                    Common problems
                  </h4>
                  <ul className="space-y-2">
                    {a.problems.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2.5 text-sm text-ink-700 leading-snug"
                      >
                        <span aria-hidden="true" className="mt-[7px] w-1.5 h-1.5 rounded-sm bg-teal-500 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 mb-2 text-sm text-ink-500 font-semibold">
                    Services that apply
                  </h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {a.serviceSlugs.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`#${slug}`}
                          className="inline-block px-2 py-0.5 rounded-sm bg-teal-50 border border-teal-100 text-xs font-medium text-teal-800 hover:border-teal-300"
                        >
                          {serviceTitle(slug)}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 mb-1.5 text-sm text-ink-500 font-semibold">
                    A typical first engagement
                  </h4>
                  <p className="text-sm text-ink-700 leading-relaxed">
                    {a.firstEngagement}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section id="engagement" className="scroll-mt-24 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-4">
              <p className="text-sm text-teal-700 font-semibold mb-4">
                How we work
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
                Engagement models
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-lg text-ink-500 leading-relaxed">
                We work inside your own cloud accounts and repositories, so
                your data and code stay with you. Most clients start with an
                assessment.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {engagementModels.map((m) => (
              <div
                key={m.title}
                className="bg-white border border-ink-100 rounded-md p-7"
              >
                <h3 className="font-display text-xl font-semibold text-ink mb-2">
                  {m.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-14 mb-6 font-display text-2xl font-semibold text-ink">
            How an assessment works
          </h3>
          <ol className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="inline-flex w-9 h-9 items-center justify-center rounded-sm border border-teal-200 bg-teal-50 font-display text-base text-teal-800">
                  {i + 1}
                </span>
                <h4 className="mt-4 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA: email first. No form here. */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="relative overflow-hidden bg-ink-950 rounded-md p-10 md:p-16">
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white leading-[1.1] text-balance">
                Tell us what you are working on
              </h2>
              <p className="mt-4 text-lg text-ink-300 leading-relaxed">
                Email us a few lines about the problem. We reply within 1–2
                business days, usually with a proposal for an assessment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-md text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  <Mail size={16} aria-hidden="true" />
                  {company.email}
                </a>
                <a
                  href={company.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white px-6 py-3.5 rounded-md text-sm font-medium border border-ink-700 hover:border-teal-400 hover:bg-white/5 transition-all"
                >
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

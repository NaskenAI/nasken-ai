import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { assessment, services } from "@/components/servicesData";

const description =
  "Nasken AI helps US companies design, build and review AI, software and cloud systems. Most engagements start with a two-week technical assessment.";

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

const steps = [
  {
    title: "Scoping call",
    description:
      "We agree what to review, who we should talk to, and the fixed fee.",
  },
  {
    title: "Review",
    description:
      "Two weeks with read access to your code, cloud console and documents, plus short conversations with your team.",
  },
  {
    title: "Report and walkthrough",
    description:
      "You get the written report and a call to go through it. The roadmap is yours to act on, with us or without us.",
  },
];

const engagementModels = [
  {
    title: "Fixed-scope projects",
    description: "A defined deliverable at a price agreed before we start.",
  },
  {
    title: "Time and materials",
    description:
      "Senior engineering time billed monthly, for work that is still taking shape.",
  },
  {
    title: "Monthly support",
    description: "Maintenance and improvements after a build is live.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Senior engineering help,{" "}
            <span className="italic text-teal-600">on contract.</span>
          </>
        }
        description="We help US companies design, build and review AI, software and cloud systems. Most engagements start with a two-week assessment."
      />

      {/* Assessment panel */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="relative overflow-hidden bg-ink-950 rounded-3xl p-8 md:p-14 noise-overlay">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-coral-400/5" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/15 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-coral-400/10 blur-3xl rounded-full" />

            <div className="relative">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold mb-5">
                  Where most clients start
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.1] text-balance">
                  {assessment.title}
                </h2>
                <p className="mt-5 text-lg text-ink-300 leading-relaxed">
                  {assessment.summary}
                </p>
                <p className="mt-3 text-sm text-teal-300">{assessment.fee}</p>
              </div>

              <div className="mt-12 grid md:grid-cols-2 gap-10">
                <CheckList label="What we look at" items={assessment.covers} />
                <CheckList label="What you get" items={assessment.delivers} />
              </div>

              <ol className="mt-12 pt-10 border-t border-ink-800 grid md:grid-cols-3 gap-8">
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="inline-flex w-9 h-9 items-center justify-center rounded-full border border-teal-400/40 bg-teal-500/10 font-display text-base text-teal-300">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-medium text-white tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-300 leading-relaxed">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                What we build
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                After the <span className="italic text-teal-600">assessment.</span>
              </h2>
            </div>
            <ul className="lg:col-span-7 lg:col-start-6 divide-y divide-ink-100 border-y border-ink-100">
              {services.map((s) => (
                <li key={s.title} className="py-6">
                  <h3 className="font-display text-xl md:text-2xl font-medium text-ink tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-base text-ink-500 leading-relaxed">
                    {s.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-16 md:py-24 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                How we work
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Three ways to <span className="italic text-teal-600">engage.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-lg text-ink-500 leading-relaxed">
                Contracts are with Nasken Inc., a US company. Engineering is
                done by our team in Karnataka, India, inside your own accounts
                and repositories.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {engagementModels.map((m) => (
              <div
                key={m.title}
                className="bg-white border border-ink-100 rounded-2xl p-7 hover:border-teal-200 transition-all"
              >
                <h3 className="font-display text-xl font-medium text-ink tracking-tight mb-2">
                  {m.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="relative overflow-hidden bg-ink-950 rounded-3xl p-10 md:p-16 noise-overlay">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-coral-400/5" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/15 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-coral-400/10 blur-3xl rounded-full" />

            <div className="relative max-w-2xl">
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.1] text-balance">
                Have an AI, software or{" "}
                <span className="italic text-teal-300">cloud problem?</span>
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?subject=services"
                  className="group inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  Scope an assessment
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
                <a
                  href="mailto:info@nasken.ai"
                  className="inline-flex items-center gap-2 text-white px-6 py-3.5 rounded-full text-sm font-medium border border-ink-700 hover:border-teal-400 hover:bg-white/5 transition-all"
                >
                  info@nasken.ai
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function CheckList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-ink-400 font-semibold mb-4">
        {label}
      </p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-base text-ink-100 leading-relaxed"
          >
            <Check
              size={16}
              className="mt-1 shrink-0 text-teal-400"
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

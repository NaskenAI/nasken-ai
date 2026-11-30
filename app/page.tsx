import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  Check,
  HeartPulse,
  Hospital,
  Rocket,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Hero from "@/components/Hero";
import ServiceTabs from "@/components/ServiceTabs";
import ContactForm from "@/components/ContactForm";
import {
  assessment,
  audiences,
  stats,
  technologies,
  trustPoints,
} from "@/components/servicesData";

const focusBlocks = [
  {
    number: "01",
    title: "Post-discharge remote patient monitoring",
    description:
      "After discharge, care teams have limited visibility into how a patient is recovering at home. We are building remote monitoring for this period, starting with diabetic foot ulcers, where early detection of wound deterioration is important.",
    listLabel: "In development",
    items: [
      "At-home wound assessment from patient-captured images",
      "Structured recovery tracking between clinic visits",
      "Review and escalation workflow for the care team",
    ],
  },
  {
    number: "02",
    title: "FHIR health-data interoperability toolkit",
    description:
      "Much of the clinical data held by Indian hospitals and labs is stored in CSVs, spreadsheets and legacy formats that other systems cannot read. We are building a toolkit that converts this data into standards-conformant FHIR, including mapping and validation.",
    listLabel: "Five components",
    items: [
      "Legacy-to-FHIR mapping",
      "Terminology mapping",
      "Conformance validation",
      "Data-quality reporting",
      "Human review interface",
    ],
  },
];

const pillars = [
  {
    href: "/services",
    label: "Services",
    title: "Consulting and contract engineering",
    description:
      "Technical assessments, custom AI systems, software and cloud engineering, and workflow automation.",
  },
  {
    href: "/#products",
    label: "Products",
    title: "Healthcare AI, in active development",
    description:
      "Post-discharge remote patient monitoring and a legacy-to-FHIR interoperability toolkit. Open to pilot partners.",
  },
];

const contactPoints = [
  "A fixed-fee, two-week technical assessment",
  "A written report and prioritised roadmap",
  "A reply within 1–2 business days",
];

// Same order as trustPoints in servicesData.
const trustIcons: LucideIcon[] = [Award, ShieldCheck, ClipboardCheck];

const audienceIcons: Record<string, LucideIcon> = {
  startups: Rocket,
  "scale-ups": TrendingUp,
  "established-companies": Building2,
  "digital-health": HeartPulse,
  "hospitals-clinics": Hospital,
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Two-pillar strip */}
      <section className="relative border-y border-ink-100 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink-200">
            {pillars.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group block py-8 md:px-10 first:md:pl-0 last:md:pr-0"
              >
                <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-2">
                  {p.label}
                </p>
                <p className="flex items-start justify-between gap-4 font-display text-xl md:text-2xl font-medium text-ink tracking-tight leading-snug">
                  {p.title}
                  <ArrowRight
                    size={18}
                    className="mt-1.5 shrink-0 text-ink-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all"
                  />
                </p>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed max-w-md">
                  {p.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section id="who-we-help" className="scroll-mt-24 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div data-reveal className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Who we help
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Engineering support at each{" "}
                <span className="italic text-teal-600">stage.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-ink-500 leading-relaxed">
                We work with startups, growing and established companies, and
                digital health organisations. Hospitals, clinics and labs can
                also work with us as pilot partners for our products.
              </p>
            </div>
          </div>

          <div data-reveal className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {audiences.map((a) => {
              const Icon = audienceIcons[a.slug];
              return (
                <div
                  key={a.slug}
                  id={a.slug}
                  className="scroll-mt-24 bg-white border border-ink-100 rounded-2xl p-6 hover:border-teal-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 border border-teal-100 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-teal-600" strokeWidth={1.8} />
                  </div>
                  <p className="text-[11px] uppercase tracking-widest text-ink-400 font-semibold">
                    {a.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-ink tracking-tight leading-snug">
                    {a.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {a.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-ink-600 leading-snug"
                      >
                        <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-950 noise-overlay relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 via-transparent to-coral-400/5" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <dl data-reveal className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {stats.map((st) => (
              <div key={st.label} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className="sr-only">{st.label}</dt>
                <dd className="font-display text-4xl md:text-5xl font-medium text-white tracking-tight">
                  {st.value}
                </dd>
                <dd className="mt-2 text-sm text-ink-300 leading-snug">
                  {st.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div data-reveal className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Services
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Consulting and contract{" "}
                <span className="italic text-teal-600">engineering.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-ink-500 leading-relaxed">
                Most engagements start with a two-week assessment to agree
                what is worth building before committing to a larger
                project.
              </p>
            </div>
          </div>

          {/* Featured assessment */}
          <div data-reveal className="relative overflow-hidden bg-ink-950 rounded-3xl p-8 md:p-12 noise-overlay mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-coral-400/5" />
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-500/15 blur-3xl rounded-full" />
            <div className="relative grid lg:grid-cols-2 gap-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold mb-5">
                  Where most clients start
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-white leading-[1.1] text-balance">
                  {assessment.title}
                </h3>
                <p className="mt-4 text-base text-ink-300 leading-relaxed">
                  {assessment.summary}
                </p>
                <p className="mt-4 text-sm text-teal-300">{assessment.fee}</p>
              </div>
              <div className="lg:pt-10">
                <ul className="space-y-3">
                  {assessment.delivers.map((item) => (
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
                <Link
                  href="/contact?subject=services"
                  className="group mt-8 inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  Scope an assessment
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div data-reveal>
            <ServiceTabs />
          </div>

          <Link
            href="/services"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            How we work
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 md:py-20 border-y border-ink-100 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="text-xs uppercase tracking-widest text-ink-500 font-semibold text-center mb-8">
            Platforms we work with
          </h2>
          <ul data-reveal className="flex flex-wrap justify-center gap-3">
            {technologies.map((t) => (
              <li
                key={t}
                className="px-5 py-2.5 rounded-xl bg-white border border-ink-100 text-sm font-medium text-ink-700 hover:border-teal-200 hover:text-teal-700 transition-colors"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-24 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div data-reveal className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Our products
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Healthcare AI{" "}
                <span className="italic text-teal-600">products.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-ink-500 leading-relaxed">
                We are developing two products: post-discharge remote patient
                monitoring and a FHIR interoperability toolkit. Both are in
                active development and open to pilot partners.
              </p>
            </div>
          </div>

          <div data-reveal className="grid md:grid-cols-2 gap-5">
            {focusBlocks.map((block) => (
              <FocusBlock key={block.number} {...block} />
            ))}
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div data-reveal className="max-w-2xl mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
              Why work <span className="italic text-teal-600">with us.</span>
            </h2>
          </div>
          <div data-reveal className="grid md:grid-cols-3 gap-5">
            {trustPoints.map((t, i) => {
              const Icon = trustIcons[i] ?? Award;
              return (
                <div
                  key={t.title}
                  className="relative bg-white border border-ink-100 rounded-2xl p-7 overflow-hidden"
                >
                  <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-teal-500 to-teal-300" />
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 border border-teal-100 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-teal-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-xl font-medium text-ink tracking-tight mb-2">
                    {t.title}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {t.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 py-24 md:py-32 bg-ink-50/40 border-t border-ink-100"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12">
            <div data-reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Contact
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Discuss your{" "}
                <span className="italic text-teal-600">project.</span>
              </h2>
              <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                Tell us what you are building and where you need help, and we
                will scope a two-week assessment. Hospitals, clinics and labs
                interested in our products are also welcome to contact us.
              </p>
              <ul className="mt-8 space-y-3">
                {contactPoints.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 text-base text-ink-700"
                  >
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-teal-600"
                      strokeWidth={2.5}
                    />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-ink-500">
                Prefer email?{" "}
                <a
                  href="mailto:info@nasken.ai"
                  className="text-teal-600 hover:text-teal-700 font-medium"
                >
                  info@nasken.ai
                </a>
              </p>
            </div>
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-96 bg-white rounded-3xl border border-ink-100 animate-pulse" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FocusBlock({
  number,
  title,
  description,
  listLabel,
  items,
}: {
  number: string;
  title: string;
  description: string;
  listLabel: string;
  items: string[];
}) {
  return (
    <div className="group relative bg-white border border-ink-100 rounded-3xl p-8 md:p-10 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-50 to-transparent rounded-bl-3xl rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4 mb-5">
          <p className="font-display text-2xl font-medium text-teal-600">
            {number}
          </p>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-coral-50 border border-coral-100 text-[10px] uppercase tracking-wider font-semibold text-coral-600">
            <span className="w-1.5 h-1.5 rounded-full bg-coral-400 animate-pulse-soft" />
            In development
          </span>
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-medium text-ink mb-4 tracking-tight leading-[1.15] text-balance">
          {title}
        </h3>
        <p className="text-base text-ink-500 leading-relaxed">{description}</p>

        <p className="mt-8 mb-4 text-xs uppercase tracking-widest text-ink-400 font-semibold">
          {listLabel}
        </p>
        <ul className="space-y-2.5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-ink-700 leading-relaxed"
            >
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/contact?subject=healthcare"
          className="group/link mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700"
        >
          Discuss a pilot
          <ArrowRight
            size={16}
            className="group-hover/link:translate-x-0.5 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
}

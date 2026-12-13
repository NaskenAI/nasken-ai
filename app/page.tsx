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
import BookingCard from "@/components/BookingCard";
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
      "Much of the clinical data held by hospitals, clinics and labs is stored in CSVs, spreadsheets and legacy formats that other systems cannot read. We are building a toolkit that converts this data into standards-conformant FHIR, including mapping and validation.",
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
      <section className="relative border-b border-ink-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink-200">
            {pillars.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group block py-8 md:px-10 first:md:pl-0 last:md:pr-0"
              >
                <p className="text-sm text-teal-700 font-semibold mb-2">
                  {p.label}
                </p>
                <p className="flex items-start justify-between gap-4 font-display text-xl md:text-2xl font-semibold text-ink leading-snug">
                  {p.title}
                  <ArrowRight
                    size={18}
                    className="mt-1.5 shrink-0 text-ink-400 group-hover:text-teal-600 transition-all"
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
      <section id="who-we-help" className="scroll-mt-24 py-20 md:py-28 bg-ink-50/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
              <p className="text-sm text-teal-700 font-semibold mb-4">
              Who we help
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Engineering support at each{" "}
              <span>stage</span>
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                We work with startups, growing and established companies, and
                digital health organisations. Hospitals, clinics and labs can
                also work with us as pilot partners for our products.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {audiences.map((a) => {
              const Icon = audienceIcons[a.slug];
              return (
                <div
                  key={a.slug}
                  id={a.slug}
                  className="scroll-mt-24 bg-white border border-ink-100 rounded-md p-6 hover:border-teal-200 transition-all duration-300"
                >
                  <div className="mb-5">
                    <Icon size={20} className="text-teal-700" strokeWidth={1.8} />
                  </div>
                  <p className="text-sm text-ink-400 font-semibold">
                    {a.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink leading-snug">
                    {a.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {a.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-ink-600 leading-snug"
                      >
                        <span className="mt-[7px] w-1.5 h-1.5 rounded-sm bg-teal-500 shrink-0" />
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
      <section className="bg-ink-950 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {stats.map((st) => (
              <div key={st.label} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className="sr-only">{st.label}</dt>
                <dd className="font-display text-3xl md:text-4xl font-semibold text-white">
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
      <section id="services" className="scroll-mt-24 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
              <p className="text-sm text-teal-700 font-semibold mb-4">
              Services
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Consulting and contract{" "}
              <span>engineering</span>
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                Most engagements start with a two-week assessment to agree
                what is worth building before committing to a larger
                project.
            </p>
          </div>

          {/* Featured assessment */}
          <div className="relative overflow-hidden bg-ink-950 rounded-md p-8 md:p-12 mb-6">
            <div className="relative grid lg:grid-cols-2 gap-10">
              <div>
                <p className="text-sm text-teal-400 font-semibold mb-5">
                  Where most clients start
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-semibold text-white leading-[1.1] text-balance">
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
                      <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-current text-teal-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact?subject=services"
                  className="group mt-8 inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-md text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  Scope an assessment
                  <ArrowRight
                    size={16}
                    className="transition-transform"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <ServiceTabs />
          </div>

          <Link
            href="/services"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-700"
          >
            How we work
            <ArrowRight
              size={16}
              className="transition-transform"
            />
          </Link>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 md:py-20 border-y border-ink-100 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="text-sm text-ink-500 font-semibold text-center mb-8">
            Platforms we work with
          </h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {technologies.map((t) => (
              <li
                key={t}
                className="px-5 py-2.5 rounded-md bg-white border border-ink-100 text-sm font-medium text-ink-700 hover:border-teal-200 hover:text-teal-700 transition-colors"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-24 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-16">
              <p className="text-sm text-teal-700 font-semibold mb-4">
              Our products
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Healthcare AI{" "}
              <span>products</span>
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                We are developing two products: post-discharge remote patient
                monitoring and a FHIR interoperability toolkit. Both are in
                active development and open to pilot partners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {focusBlocks.map((block) => (
              <FocusBlock key={block.number} {...block} />
            ))}
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="py-20 md:py-28 bg-ink-50/60 border-t border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Why work <span>with us</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {trustPoints.map((t, i) => {
              const Icon = trustIcons[i] ?? Award;
              return (
                <div
                  key={t.title}
                  className="relative bg-white border border-ink-100 rounded-md p-7 overflow-hidden"
                >
                  <div className="mb-5">
                    <Icon size={20} className="text-teal-700" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-2">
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
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm text-teal-700 font-semibold mb-4">
                Contact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
                Discuss your{" "}
                <span>project</span>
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
                    <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-current text-teal-700" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-ink-500">
                Prefer email?{" "}
                <a
                  href="mailto:info@nasken.ai"
                  className="text-teal-700 hover:text-teal-700 font-medium"
                >
                  info@nasken.ai
                </a>
              </p>
            </div>
            <div className="lg:col-span-7">
              <BookingCard />
              <Suspense
                fallback={
                  <div className="h-96 bg-white rounded-md border border-ink-100 animate-pulse" />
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
    <div className="group relative bg-white border border-ink-100 rounded-md p-8 md:p-10 hover:border-teal-200 transition-all duration-300">
      <div className="relative">
        <div className="flex items-center justify-between gap-4 mb-5">
          <p className="font-display text-2xl font-semibold text-teal-700">
            {number}
          </p>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-coral-50 border border-coral-100 text-sm font-semibold text-coral-600">
            <span className="w-1.5 h-1.5 rounded-sm bg-coral-400" />
            In development
          </span>
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-4 leading-[1.15] text-balance">
          {title}
        </h3>
        <p className="text-base text-ink-500 leading-relaxed">{description}</p>

        <p className="mt-8 mb-4 text-sm text-ink-400 font-semibold">
          {listLabel}
        </p>
        <ul className="space-y-2.5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-ink-700 leading-relaxed"
            >
              <span className="mt-[7px] w-1.5 h-1.5 rounded-sm bg-teal-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/contact?subject=healthcare"
          className="group/link mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-700"
        >
          Discuss a pilot
          <ArrowRight
            size={16}
            className="transition-transform"
          />
        </Link>
      </div>
    </div>
  );
}

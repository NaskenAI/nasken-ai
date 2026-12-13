import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  HeartPulse,
  Hospital,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Hero from "@/components/Hero";
import ServiceTabs from "@/components/ServiceTabs";
import ContactForm from "@/components/ContactForm";
import BookingCard from "@/components/BookingCard";
import {
  assessment,
  audiences,
  technologies,
  trustPoints,
} from "@/components/servicesData";

// The wound-monitoring product is no longer listed here or on /about.
const focusBlock = {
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
};

const pillars = [
  {
    href: "/services",
    label: "Services",
    title: "AI and data engineering for healthcare",
    description:
      "AI readiness and governance, workflow and document automation, and data engineering and integration.",
  },
  {
    href: "/#products",
    label: "Products",
    title: "FHIR interoperability toolkit, in development",
    description:
      "A toolkit that converts legacy clinical data into FHIR. Open to pilot partners.",
  },
];

const contactPoints = [
  "A fixed-fee, 2–4 week assessment",
  "A written report and prioritised roadmap",
  "A reply within 1–2 business days",
];

// Same order as trustPoints in servicesData.
const trustIcons: LucideIcon[] = [Award, ShieldCheck, ClipboardCheck];

const audienceIcons: Record<string, LucideIcon> = {
  providers: Hospital,
  "health-tech": HeartPulse,
  "health-plans": Building2,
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
              Healthcare organisations and health insurers
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                We work with providers, health tech companies and health plans
                that need AI built and run responsibly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {audiences.map((a) => {
              const Icon = audienceIcons[a.slug];
              return (
                <div
                  key={a.slug}
                  id={a.slug}
                  className="scroll-mt-24 bg-white border border-ink-100 rounded-md p-6 hover:border-teal-200 transition-all duration-300"
                >
                  <div className="mb-5">
                    <Icon size={20} className="text-teal-700" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <p className="text-sm text-ink-500 font-semibold">
                    {a.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink leading-snug">
                    {a.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {a.problems.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-ink-600 leading-snug"
                      >
                        <span aria-hidden="true" className="mt-[7px] w-1.5 h-1.5 rounded-sm bg-teal-500 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <Link
            href="/services#who-we-work-with"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            Problems we solve and how a first engagement works
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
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
              AI and data engineering for healthcare
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                Most engagements start with a 2–4 week assessment to agree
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
                  href="/contact"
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
            Service details and engagement models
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
              Our product
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Built in house
            </h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
                Alongside client work, we are building a FHIR interoperability
                toolkit. It is in active development and open to pilot
                partners. There is no public demo yet.
            </p>
          </div>

          <div className="max-w-3xl">
            <FocusBlock {...focusBlock} />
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
                Tell us what you are working on and where you need help, and we
                will scope an assessment. Organisations interested in piloting
                our FHIR toolkit are also welcome to get in touch.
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
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FocusBlock({
  title,
  description,
  listLabel,
  items,
}: {
  title: string;
  description: string;
  listLabel: string;
  items: string[];
}) {
  return (
    <div className="group relative bg-white border border-ink-100 rounded-md p-8 md:p-10 hover:border-teal-200 transition-all duration-300">
      <div className="relative">
        <div className="flex items-center justify-end gap-4 mb-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-coral-50 border border-coral-100 text-sm font-semibold text-coral-600">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-sm bg-coral-400" />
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
          href="/contact"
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

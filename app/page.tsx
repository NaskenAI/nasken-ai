import Link from "next/link";
import Hero from "@/components/Hero";
import { ArrowRight, Check } from "lucide-react";
import { assessment, services, trustPoints } from "@/components/servicesData";

const focusBlocks = [
  {
    number: "01",
    title: "Post-discharge remote patient monitoring",
    description:
      "The weeks after a patient leaves hospital are where recovery is won or lost, and where clinical visibility is thinnest. We're building monitoring that works from the patient's home, starting with diabetic foot ulcers — where a wound that goes unwatched is the difference between a dressing change and an amputation.",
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
      "Most clinical data in Indian hospitals and labs lives in CSVs, spreadsheets, and legacy formats that no other system can read. We're building the toolkit that turns it into standards-conformant FHIR, with the mapping and validation work that step actually requires.",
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
    title: "Consulting and contract engineering for US companies",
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

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Services
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Senior engineering help,{" "}
                <span className="italic text-teal-600">on contract.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-ink-500 leading-relaxed">
                Most engagements start with a two-week assessment, so we both
                know what&apos;s worth building before anyone commits to a
                larger project.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Featured assessment card */}
            <div className="lg:col-span-6 relative overflow-hidden bg-ink-950 rounded-3xl p-8 md:p-10 noise-overlay">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-coral-400/5" />
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-500/15 blur-3xl rounded-full" />
              <div className="relative">
                <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold mb-5">
                  Where most clients start
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-white leading-[1.1] text-balance">
                  {assessment.title}
                </h3>
                <p className="mt-4 text-base text-ink-300 leading-relaxed">
                  {assessment.summary}
                </p>
                <ul className="mt-7 space-y-3">
                  {assessment.delivers.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-ink-100 leading-relaxed"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-teal-400"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 text-sm text-ink-300">{assessment.fee}</p>
                <Link
                  href="/contact?subject=services"
                  className="group mt-7 inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  Scope an assessment
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>

            {/* Services list */}
            <div className="lg:col-span-6">
              <ul className="divide-y divide-ink-100 border-y border-ink-100">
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
              <Link
                href="/services"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700"
              >
                How we work
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="scroll-mt-24 py-24 md:py-32 bg-ink-50/40 border-y border-ink-100"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-teal-600 font-semibold mb-4">
                Our products
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
                Two problems, taken{" "}
                <span className="italic text-teal-600">seriously.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-ink-500 leading-relaxed">
                We&apos;re an early-stage team, so we&apos;re building two
                things properly rather than six things thinly. Both are in
                active development and open to pilot partners.
              </p>
            </div>
          </div>

          {/* Two focus blocks */}
          <div className="grid md:grid-cols-2 gap-5">
            {focusBlocks.map((block) => (
              <FocusBlock key={block.number} {...block} />
            ))}
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ink leading-[1.1] text-balance">
              Why work <span className="italic text-teal-600">with us.</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustPoints.map((t) => (
              <div key={t.title} className="border-t-2 border-teal-500 pt-5">
                <h3 className="font-display text-lg font-medium text-ink tracking-tight mb-2">
                  {t.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {t.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-24 md:pb-32 bg-gradient-to-b from-white to-ink-50/40">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="relative overflow-hidden bg-ink-950 rounded-3xl p-10 md:p-16 noise-overlay">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-coral-400/5" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/15 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-coral-400/10 blur-3xl rounded-full" />

            <div className="relative max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold mb-5">
                Work with us
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.1] text-balance">
                Have an AI, software or{" "}
                <span className="italic text-teal-300">cloud problem?</span>
              </h2>
              <p className="mt-5 text-lg text-ink-300 leading-relaxed">
                Tell us what you&apos;re building and where you&apos;re stuck,
                and we&apos;ll scope a two-week assessment. Hospitals, clinics
                and labs interested in our products are welcome too.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?subject=services"
                  className="group inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-full text-sm font-medium hover:bg-teal-50 transition-all"
                >
                  Get in touch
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
    <div className="group relative bg-white border border-ink-100 rounded-3xl p-8 md:p-10 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-500/5 transition-all">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-50 to-transparent rounded-bl-3xl rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <p className="font-display text-2xl font-medium text-teal-600 mb-5">
          {number}
        </p>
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
      </div>
    </div>
  );
}

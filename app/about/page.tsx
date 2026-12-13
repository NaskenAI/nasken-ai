import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  Brain,
  ClipboardCheck,
  Layers,
  UserCheck,
  Cpu,
  Lock,
  Eye,
} from "lucide-react";

const description =
  "Nasken AI is a Boston-based AI and data engineering company for healthcare organisations and health insurers, founded by Sandesh GV.";

export const metadata: Metadata = {
  title: "About — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/about" },
  openGraph: {
    title: "About — Nasken AI",
    description,
    url: "https://www.nasken.ai/about",
    siteName: "Nasken AI",
    type: "website",
  },
};

// The wound-monitoring product is no longer listed here or on the home page.
const offerings = [
  {
    icon: Layers,
    label: "Legacy clinical data to FHIR conversion and validation",
  },
  { icon: Brain, label: "Terminology mapping and data-quality reporting" },
];

const techPillars = [
  {
    icon: Cpu,
    title: "Production-grade ML",
    description:
      "Machine learning and data engineering practices suited to systems that run in production.",
  },
  {
    icon: UserCheck,
    title: "A person reviews what matters",
    description:
      "Anything consequential is checked by a person before it takes effect. AI supports a clinician's or reviewer's judgement; it does not replace it.",
  },
  {
    icon: Lock,
    title: "Secure by design",
    description:
      "Consent capture, audit logging and data minimisation built in from the start.",
  },
  {
    icon: Layers,
    title: "Standards-first data",
    description:
      "FHIR R4 as the target format, with conformance validation and terminology mapping treated as first-class problems.",
  },
  {
    icon: Eye,
    title: "Explainable AI",
    description:
      "Models that show the basis for their outputs, so clinicians can review them.",
  },
  {
    icon: ClipboardCheck,
    title: "Tested before release",
    description:
      "Test sets built from representative data, so accuracy is measured before and after each change.",
  },
];

const recognitions = [
  {
    name: "NVIDIA Inception Program",
    description: "Member of NVIDIA's startup programme.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Nasken"
        title={
          <>
            AI and data engineering for{" "}
            <span className="text-teal-700">healthcare organisations</span>{" "}
            and health insurers.
          </>
        }
      />

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <p className="text-sm text-teal-700 font-semibold mb-4">
                  Our story
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
                  Company overview
                </h2>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 space-y-5 text-lg text-ink-600 leading-relaxed">
              <p>
                <strong className="text-ink font-medium">Nasken AI</strong> is
                an AI and data engineering company for healthcare
                organisations and health insurers: providers, health tech
                companies and health plans. We take on consulting and contract
                engineering work, and we build a healthcare data product of our
                own.
              </p>
              <p>
                Nasken was founded by{" "}
                <a
                  href="https://www.linkedin.com/in/sandeshgv/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 font-medium underline underline-offset-2"
                >
                  Sandesh GV
                </a>
                , who has spent 13+ years in software engineering at Bosch,
                Oracle and Meta. Sandesh is an IEEE Senior Member and a member
                of the HIMSS digital transformation committee.
              </p>
              <p>
                Our product is a toolkit that converts legacy clinical data
                into standards-conformant FHIR. It is in active development.
                Consent, auditability and data minimisation are design
                constraints from the start rather than retrofits.
              </p>
              <p>
                We&apos;re an early-stage, pre-revenue startup backed by angel
                investment, currently focused on core platform development,
                pilot programs, and clinical partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="relative bg-teal-50/60 rounded-md p-10 md:p-16 border border-teal-100/60 overflow-hidden">
            <div className="relative">
              <p className="text-sm text-teal-700 font-semibold mb-5">
                Our vision
              </p>
              <p className="font-display text-2xl md:text-3xl font-semibold text-ink leading-[1.25] text-balance">
                To help healthcare organisations and health plans use AI and
                data in ways they can check, explain and audit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our products */}
      <section className="py-16 md:py-20 bg-ink-50/40 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm text-teal-700 font-semibold mb-4">
              Our product
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              FHIR interoperability toolkit, in development
            </h2>
            <p className="mt-5 text-base text-ink-500 leading-relaxed">
              Looking for engineering help instead?{" "}
              <Link
                href="/services"
                className="text-teal-700 hover:text-teal-700 font-medium underline underline-offset-2"
              >
                See our services
              </Link>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl">
            {offerings.map((o) => (
              <div
                key={o.label}
                className="flex items-center gap-4 bg-white rounded-md p-5 border border-ink-100 hover:border-teal-200 hover:shadow-sm transition-all"
              >
                <div className="shrink-0">
                  <o.icon size={18} className="text-teal-700" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-ink-700">{o.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology pillars */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <p className="text-sm text-teal-700 font-semibold mb-4">
              Technology &amp; approach
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              How we build healthcare AI and data systems
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {techPillars.map((p) => (
              <div
                key={p.title}
                className="group relative bg-white border border-ink-100 rounded-md p-7 hover:border-teal-200 transition-all"
              >
                <div className="mb-5">
                  <p.icon
                    size={20}
                    className="text-teal-700"
                    strokeWidth={1.8}
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-[1.1] text-balance">
              Affiliations
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recognitions.map((r) => (
              <div
                key={r.name}
                className="bg-white border border-ink-100 rounded-md p-6 hover:border-teal-200 transition-all"
              >
                <h3 className="font-display text-lg font-semibold text-ink mb-2">
                  {r.name}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {r.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

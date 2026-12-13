import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, FileText } from "lucide-react";
import { company } from "@/components/company";

const heroPoints = [
  "Fixed-fee 2–4 week assessment",
  "Built in your own cloud",
  "Reply within 1–2 business days",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="max-w-xl">
            <div className="text-sm font-medium text-teal-300 mb-6">
              Healthcare organisations and health insurers
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-semibold text-white leading-[1.08] text-balance">
              AI and data engineering for{" "}
              <span>healthcare and health plans</span>
            </h1>

            <p className="mt-6 text-lg text-ink-300 leading-relaxed max-w-lg">
              We help providers, health tech companies and health plans set
              up governance for AI, automate document-heavy work with a person
              reviewing the output, and get their data ready for AI.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={company.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-teal-500 text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-teal-400 transition-colors"
              >
                <CalendarDays size={16} />
                Book a 30-minute call
              </a>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 bg-white/5 text-white px-6 py-3.5 rounded-md text-sm font-semibold border border-white/15 hover:bg-white/10 transition-colors"
              >
                Explore services
                <ArrowRight
                  size={16}
                  className="transition-transform"
                />
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-ink-300">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-current text-teal-400" />
                  {p}
                </li>
              ))}
            </ul>

            <p className="mt-10 pt-6 border-t border-white/10 text-xs text-ink-400">
              NVIDIA Inception member
            </p>
          </div>

          {/* Right: assessment visual */}
          <div className="relative">
            <AssessmentVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

const findings: {
  impact: "High" | "Medium" | "Low";
  text: string;
}[] = [
  {
    impact: "High",
    text: "An AI tool summarises prior authorisation requests, with no record of who reviewed each summary.",
  },
  {
    impact: "Medium",
    text: "There is no list of the AI tools in use or who owns each one.",
  },
  {
    impact: "Low",
    text: "Provider directory data is loaded into the FHIR API by hand each week.",
  },
];

const impactStyles = {
  High: "bg-coral-50 text-coral-600 border-coral-100",
  Medium: "bg-teal-50 text-teal-700 border-teal-100",
  Low: "bg-ink-50 text-ink-600 border-ink-100",
};

const roadmap = [
  { when: "Weeks 1–2", what: "Log every review" },
  { when: "Month 1", what: "Write an AI inventory" },
  { when: "Quarter 1", what: "Automate the directory load" },
];

function AssessmentVisual() {
  return (
    <div className="relative">

      <div className="relative bg-white rounded-md border border-ink-100 p-6 sm:p-7 overflow-hidden">

        {/* Header */}
        <div className="relative flex flex-wrap items-start justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="shrink-0">
              <FileText size={16} className="text-teal-700" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">
                AI and data assessment
              </p>
              <p className="text-xs text-ink-500">
                Hypothetical health plan · findings ranked by impact
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-coral-50 border border-coral-100">
            <div aria-hidden="true" className="w-1.5 h-1.5 rounded-sm bg-coral-400" />
            <span className="text-sm font-semibold text-coral-700">
              Example
            </span>
          </div>
        </div>

        {/* Findings */}
        <ul className="relative space-y-2.5 mb-6">
          {findings.map((f) => (
            <li
              key={f.text}
              className="flex items-start gap-3 bg-ink-50/60 rounded-md p-3.5 border border-ink-100"
            >
              <span
                className={`shrink-0 w-16 text-center px-2 py-0.5 rounded-full border text-[10px] uppercase tracking-wider font-semibold ${impactStyles[f.impact]}`}
              >
                {f.impact}
              </span>
              <p className="text-sm text-ink-700 leading-snug">{f.text}</p>
            </li>
          ))}
        </ul>

        {/* Roadmap */}
        <p className="relative text-sm text-ink-500 font-semibold mb-2.5">
          Roadmap
        </p>
        <div className="relative grid grid-cols-3 gap-2">
          {roadmap.map((r) => (
            <div
              key={r.when}
              className="rounded-md border border-ink-100 bg-white p-2.5 sm:p-3"
            >
              <p className="text-sm text-teal-700 font-semibold">
                {r.when}
              </p>
              <p className="mt-1 text-xs text-ink-700 leading-snug">
                {r.what}
              </p>
            </div>
          ))}
        </div>

        <p className="relative mt-6 pt-5 border-t border-ink-100 text-xs text-ink-500 leading-relaxed">
          Example only: not a real client. An assessment is delivered as a
          written report and a walkthrough call.
        </p>
      </div>
    </div>
  );
}

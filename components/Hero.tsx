import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, FileText } from "lucide-react";
import { company } from "@/components/company";

const heroPoints = [
  "Fixed-fee two-week assessment",
  "Built in your own cloud",
  "Reply within 1–2 business days",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_20%,rgba(14,124,123,0.35),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_0%_100%,rgba(242,108,90,0.10),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern-dark bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="max-w-xl opacity-0 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-ink-200 mb-7">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              AI, software and cloud engineering
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] text-balance">
              AI, software engineering and{" "}
              <span className="bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent">
                consulting
              </span>
            </h1>

            <p className="mt-6 text-lg text-ink-300 leading-relaxed max-w-lg">
              We help companies design, build and review AI, software and
              cloud systems, and we build our own healthcare AI products.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={company.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-teal-500 text-white px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/20"
              >
                <CalendarDays size={16} />
                Book a 30-minute call
              </a>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 bg-white/5 text-white px-6 py-3.5 rounded-lg text-sm font-semibold border border-white/15 hover:bg-white/10 transition-colors"
              >
                Explore services
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-ink-300">
                  <CheckCircle2 size={16} className="text-teal-400 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <p className="mt-10 pt-6 border-t border-white/10 text-xs text-ink-400">
              NVIDIA Inception member
            </p>
          </div>

          {/* Right: assessment visual */}
          <div className="relative opacity-0 animate-fade-up [animation-delay:200ms]">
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
    text: "The inference API runs in one region with no failover.",
  },
  {
    impact: "Medium",
    text: "There is no evaluation set, so model changes ship untested.",
  },
  {
    impact: "Low",
    text: "The search index rebuilds nightly, so answers lag same-day edits.",
  },
];

const impactStyles = {
  High: "bg-coral-50 text-coral-600 border-coral-100",
  Medium: "bg-teal-50 text-teal-700 border-teal-100",
  Low: "bg-ink-50 text-ink-600 border-ink-100",
};

const roadmap = [
  { when: "Weeks 1–2", what: "Add failover" },
  { when: "Month 1", what: "Build an evaluation set" },
  { when: "Quarter 1", what: "Incremental indexing" },
];

function AssessmentVisual() {
  return (
    <div className="relative">
      {/* Background card */}
      <div className="absolute -inset-4 bg-gradient-to-br from-teal-400/20 to-coral-400/10 rounded-[2rem] blur-2xl" />

      <div className="relative bg-white rounded-2xl shadow-2xl shadow-black/40 border border-ink-100 p-6 sm:p-7 overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-teal-100/50 rounded-full blur-3xl" />

        {/* Header */}
        <div className="relative flex flex-wrap items-start justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0">
              <FileText size={16} className="text-teal-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink">
                Technical assessment
              </p>
              <p className="text-xs text-ink-500">Findings, ranked by impact</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ink-50 border border-ink-100">
            <div className="w-1.5 h-1.5 rounded-full bg-ink-300 animate-pulse-soft" />
            <span className="text-[10px] uppercase tracking-wider font-semibold text-ink-500">
              Illustrative example
            </span>
          </div>
        </div>

        {/* Findings */}
        <ul className="relative space-y-2.5 mb-6">
          {findings.map((f) => (
            <li
              key={f.text}
              className="flex items-start gap-3 bg-ink-50/60 rounded-xl p-3.5 border border-ink-100"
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
        <p className="relative text-[10px] uppercase tracking-wider text-ink-500 font-semibold mb-2.5">
          Roadmap
        </p>
        <div className="relative grid grid-cols-3 gap-2">
          {roadmap.map((r) => (
            <div
              key={r.when}
              className="rounded-xl border border-ink-100 bg-white p-2.5 sm:p-3"
            >
              <p className="text-[10px] uppercase tracking-wider text-teal-600 font-semibold">
                {r.when}
              </p>
              <p className="mt-1 text-xs text-ink-700 leading-snug">
                {r.what}
              </p>
            </div>
          ))}
        </div>

        <p className="relative mt-6 pt-5 border-t border-ink-100 text-xs text-ink-500 leading-relaxed">
          Delivered in two weeks as a written report and a walkthrough call.
        </p>
      </div>
    </div>
  );
}

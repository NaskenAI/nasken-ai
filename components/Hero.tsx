import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal-50/60 via-white to-white pointer-events-none" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 -left-32 w-[400px] h-[400px] bg-coral-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-30 pointer-events-none [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div className="max-w-xl opacity-0 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur border border-ink-100 text-xs font-medium text-ink-700 mb-7 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
              </span>
              AI, software and cloud engineering
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-ink leading-[1.02] text-balance">
              AI, software engineering and{" "}
              <span className="italic text-teal-600">consulting.</span>
            </h1>

            <p className="mt-7 text-lg md:text-xl text-ink-500 leading-relaxed max-w-lg">
              We help companies design, build and review AI, software and
              cloud systems, and we build our own healthcare AI products.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 bg-ink text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-ink-800 transition-all shadow-lg shadow-ink/10 hover:shadow-xl hover:shadow-ink/20"
              >
                Explore services
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 bg-white text-ink px-6 py-3.5 rounded-full text-sm font-medium border border-ink-200 hover:border-ink-400 hover:bg-ink-50 transition-all"
              >
                Our healthcare products
              </Link>
            </div>

            {/* Affiliation */}
            <div className="mt-14 pt-8 border-t border-ink-100">
              <p className="text-xs text-ink-500">NVIDIA Inception member</p>
            </div>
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
      <div className="absolute -inset-4 bg-gradient-to-br from-teal-100/60 to-coral-100/40 rounded-[2rem] blur-2xl" />

      <div className="relative bg-white rounded-3xl shadow-2xl shadow-ink-900/10 border border-ink-100 p-6 sm:p-7 overflow-hidden">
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

import { Check } from "lucide-react";
import { company } from "@/components/company";
import { ButtonLink, Container } from "@/components/ui";

const heroPoints = [
  "Fixed-fee two-week assessment",
  "Built in your own cloud",
  "NDA before we talk, BAA for patient data",
];

export default function Hero() {
  return (
    <section className="bg-ink-900 text-white">
      <Container className="py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
        <div className="space-y-6">
          <span className="inline-block rounded-full border border-teal-700 px-3 py-1.5 text-[13px] font-semibold tracking-wide text-teal-200">
            AI and data engineering for healthcare and health insurance
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-balance">
            AI for healthcare and health insurance, with the outcome{" "}
            <span className="text-teal-300">agreed up front.</span>
          </h1>
          <p className="max-w-xl text-lg md:text-[19px] text-ink-200 leading-relaxed">
            We help providers, health tech companies and health insurers
            assess, build and govern AI: FHIR data engineering, clinical and
            claims document automation, and AI governance. Based in Boston.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={company.booking} variant="accent">
              Book a 30-minute call
            </ButtonLink>
            <ButtonLink href="#our-work" variant="outlineOnDark">
              {"See what we've built"}
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-ink-200">
            {heroPoints.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.5} className="text-teal-300" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <AssessmentExample />
      </Container>
    </section>
  );
}

const findings: { impact: "High" | "Medium" | "Low"; text: string }[] = [
  {
    impact: "High",
    text: "Prior authorization requests are re-keyed by hand into two systems.",
  },
  {
    impact: "Medium",
    text: "The claims-coding model has no test set, so changes ship unchecked.",
  },
  { impact: "Low", text: "AI usage costs aren't tracked per workflow." },
];

const impactStyles = {
  High: "bg-coral-50 text-coral-700",
  Medium: "bg-amber-50 text-amber-800",
  Low: "bg-teal-50 text-teal-700",
};

const roadmap = [
  { when: "Weeks 1–2", what: "Test set for the coding model" },
  { when: "Month 1", what: "Automate prior-auth intake" },
  { when: "Quarter 1", what: "Cost tracking per workflow" },
];

// A labelled, made-up example of what an assessment produces.
function AssessmentExample() {
  return (
    <div className="rounded-2xl bg-white p-6 text-ink space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-bold">Technical assessment</p>
          <p className="text-[13px] text-ink-500">
            Regional health plan · findings ranked by impact
          </p>
        </div>
        <span className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-500">
          Illustrative example
        </span>
      </div>

      <ul className="space-y-2.5">
        {findings.map((f) => (
          <li key={f.text} className="flex items-start gap-3 rounded-lg border border-ink-100 p-3">
            <span
              className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${impactStyles[f.impact]}`}
            >
              {f.impact}
            </span>
            <span className="text-sm leading-relaxed">{f.text}</span>
          </li>
        ))}
      </ul>

      <p className="pt-1 text-xs font-bold tracking-[0.06em] text-ink-500">ROADMAP</p>
      <div className="grid grid-cols-3 gap-2">
        {roadmap.map((r) => (
          <div key={r.when} className="rounded-lg border border-ink-100 p-2.5">
            <p className="text-[11px] font-bold uppercase text-teal-700">{r.when}</p>
            <p className="mt-1 text-[13px] leading-snug">{r.what}</p>
          </div>
        ))}
      </div>

      <p className="border-t border-ink-100 pt-3 text-[13px] text-ink-500">
        Example only, not a real client. Delivered in two weeks as a written
        report and a walkthrough call.
      </p>
    </div>
  );
}

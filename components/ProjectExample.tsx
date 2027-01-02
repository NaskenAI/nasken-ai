import type { ReactNode } from "react";

// The made-up example beside "The problem" on each project page, in the style
// of the assessment card in Hero.tsx.

function Panel({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="space-y-4 rounded-2xl border border-ink-200 bg-white p-6 text-ink shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-bold">{title}</p>
        <span className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-500">
          Illustrative example
        </span>
      </div>
      {children}
      <p className="border-t border-ink-100 pt-3 text-[13px] text-ink-500">
        Made-up data.{note && ` ${note}`}
      </p>
    </div>
  );
}

const box = "rounded-lg border border-ink-100 p-3";
const label = "text-[13px] font-bold text-teal-700";

function Scribecheck() {
  return (
    <Panel title="One flag">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className={box}>
          <p className={label}>Transcript</p>
          <p className="mt-1 text-[15px]">“I take ibuprofen 400 mg three times a day.”</p>
        </div>
        <div className={box}>
          <p className={label}>Note</p>
          <p className="mt-1 text-[15px]">“Ibuprofen 400 mg twice daily.”</p>
        </div>
      </div>
      <p className="rounded-lg bg-ink-50 p-3 text-[15px]">
        <strong>Flag:</strong> Changed fact: how often it&apos;s taken
      </p>
    </Panel>
  );
}

const evidence = [
  {
    criterion: "Sleep test meets the threshold",
    result: "Evidence found",
    detail: "Page 2, “AHI: 15.0 events/hour, 96 events”",
  },
  {
    criterion: "Follow-up visit was on time",
    result: "Needs review",
    detail: "Two different dates in the packet",
  },
  { criterion: "Symptoms improved", result: "Needs review", detail: "Nothing found" },
];

function Evidence() {
  return (
    <Panel title="One packet, three criteria" note="A sketch of the screen we're building.">
      <ul className="space-y-2.5">
        {evidence.map((e) => (
          <li key={e.criterion} className={box}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-[15px] font-semibold">{e.criterion}</p>
              <p className="text-sm font-bold text-teal-700">{e.result}</p>
            </div>
            <p className="text-sm text-ink-600">{e.detail}</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

const policySteps = [
  {
    name: "Policy",
    text: "The follow-up visit happens from the 31st to the 91st day after starting therapy.",
  },
  { name: "Rule", text: "days since start is between 31 and 91" },
  { name: "Tests", text: "day 30 no, day 31 yes, day 91 yes, day 92 no" },
];

function Policy() {
  return (
    <Panel title="From a sentence to a test">
      <ol>
        {policySteps.map((s, i) => (
          <li key={s.name}>
            {i > 0 && <div aria-hidden="true" className="ml-6 h-4 w-0.5 bg-teal-500" />}
            <div className={box}>
              <p className={label}>{s.name}</p>
              <p className="mt-1 text-[15px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function SmallTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="w-full text-left text-[15px]">
      <thead>
        <tr className="border-b border-ink-200">
          {head.map((h) => (
            <th key={h} scope="col" className="py-2 pr-3 font-bold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first} className="border-b border-ink-100 align-top last:border-0">
            <th scope="row" className="py-2 pr-3 font-medium text-ink-700">
              {first}
            </th>
            {rest.map((cell, i) => (
              <td key={i} className="py-2 pr-3 font-semibold tabular-nums">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Scorecard() {
  return (
    <Panel title="Two insurers, side by side">
      <SmallTable
        head={["Check", "Insurer A", "Insurer B"]}
        rows={[
          ["Required fields present", "97%", "81%"],
          ["Broken links between records", "0", "46"],
          ["Typical delay", "1 day", "9 days"],
        ]}
      />
    </Panel>
  );
}

function Metrics() {
  return (
    <Panel title="The same 100 requests, counted two ways">
      <p className="text-[15px] text-ink-700">
        80 approved, 6 partly approved, 10 denied and 4 withdrawn.
      </p>
      <SmallTable
        head={["How it's counted", "Approved"]}
        rows={[
          ["Count partly approved as approved, leave out withdrawn", "89.6%"],
          ["Count only fully approved, out of all requests", "80.0%"],
        ]}
      />
    </Panel>
  );
}

const examples: Record<string, () => JSX.Element> = {
  scribecheck: Scribecheck,
  "evidence-checker": Evidence,
  "policy-to-rules": Policy,
  "payer-data-scorecard": Scorecard,
  "prior-authorization-metrics": Metrics,
};

export default function ProjectExample({ slug }: { slug: string }) {
  const Example = examples[slug];
  return Example ? <Example /> : null;
}

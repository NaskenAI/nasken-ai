"use client";

import { useState } from "react";
import { Choices, DemoShell, Field, Result, inputClass } from "./DemoShell";
import {
  checkSleepTestInput,
  checkVisit,
  runEdgeTests,
  verdictLabels,
  type RuleResult,
} from "./policyRules";

const edgeTests = runEdgeTests();

function Verdict({ result, prefix }: { result: RuleResult; prefix?: string }) {
  const warn = result.verdict !== "fits";
  return (
    <Result warn={warn}>
      {prefix && <p className="text-[15px] text-ink-600">{prefix}</p>}
      <p className={`text-lg font-bold ${warn ? "text-sand-700" : "text-ink"}`}>{result.title}</p>
      {result.detail && <p className="text-base text-ink-700">{result.detail}</p>}
    </Result>
  );
}

export default function PolicyDemo() {
  const [start, setStart] = useState("2026-03-02");
  const [visit, setVisit] = useState("2026-04-02");
  const [index, setIndex] = useState("14.6");
  const [events, setEvents] = useState("60");
  const [symptom, setSymptom] = useState<"yes" | "no">("yes");

  const visitResult = checkVisit(start, visit);
  const sleepResult = checkSleepTestInput(index, events, symptom === "yes");
  const passed = edgeTests.filter((t) => t.actual === t.expected).length;

  return (
    <DemoShell>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5">
          <h3 className="text-xl font-bold text-ink">Was the follow-up visit on time?</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="therapy-start" label="Therapy start date">
              <input
                id="therapy-start"
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field id="visit-date" label="Visit date">
              <input
                id="visit-date"
                type="date"
                value={visit}
                onChange={(e) => setVisit(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <Verdict
            result={visitResult}
            prefix={
              visitResult.days !== null && visitResult.days >= 0
                ? `Day ${visitResult.days.toLocaleString("en-US")} of therapy`
                : undefined
            }
          />
        </div>

        <div className="space-y-5">
          <h3 className="text-xl font-bold text-ink">Does the sleep test meet the threshold?</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="sleep-index" label="Index (events per hour)">
              <input
                id="sleep-index"
                inputMode="decimal"
                autoComplete="off"
                value={index}
                onChange={(e) => setIndex(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field id="sleep-events" label="Number of events">
              <input
                id="sleep-events"
                inputMode="numeric"
                autoComplete="off"
                value={events}
                onChange={(e) => setEvents(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <Choices
            name="symptom"
            legend="A qualifying symptom or condition is documented"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            value={symptom}
            onChange={setSymptom}
          />
          <Verdict result={sleepResult} />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-ink">Edge tests</h3>
        <p className="text-base text-ink-600">
          The same two rules, run on this page at the edges of the policy. {passed} of{" "}
          {edgeTests.length} pass.
        </p>
        <div
          className="relative overflow-x-auto rounded-xl border border-ink-100"
          role="region"
          aria-label="Table: edge tests"
          tabIndex={0}
        >
          <table className="w-full min-w-[640px] text-left text-[15px] text-ink-700">
            <thead className="bg-ink-50 text-ink">
              <tr>
                {["Case", "Expected", "Result", "Pass or fail"].map((h) => (
                  <th key={h} scope="col" className="px-4 py-2.5 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {edgeTests.map((t) => (
                <tr key={t.name} className="border-t border-ink-100 align-top">
                  <th scope="row" className="px-4 py-2.5 font-semibold text-ink">
                    {t.name}
                  </th>
                  <td className="px-4 py-2.5">{verdictLabels[t.expected]}</td>
                  <td className="px-4 py-2.5">{verdictLabels[t.actual]}</td>
                  <td
                    className={`px-4 py-2.5 font-semibold ${
                      t.actual === t.expected ? "text-ink" : "bg-sand-50 text-sand-700"
                    }`}
                  >
                    {t.actual === t.expected ? "Pass" : "Fail"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DemoShell>
  );
}

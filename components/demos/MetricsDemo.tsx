"use client";

import { useState } from "react";
import { Choices, DemoShell, Field, Result, inputClass } from "./DemoShell";
import {
  allCombinations,
  countsProblem,
  formatHours,
  parseCount,
  parseTimes,
  partlyLabels,
  range,
  rates,
  withdrawnLabels,
  type Counts,
  type PartlyChoice,
  type WithdrawnChoice,
} from "./metrics";

const inputs: { key: keyof Counts; label: string }[] = [
  { key: "approved", label: "Fully approved" },
  { key: "partly", label: "Partly approved" },
  { key: "denied", label: "Denied" },
  { key: "withdrawn", label: "Withdrawn" },
];

const n = (value: number) => value.toLocaleString("en-US");

export default function MetricsDemo() {
  const [text, setText] = useState({ approved: "80", partly: "6", denied: "10", withdrawn: "4" });
  const [partly, setPartly] = useState<PartlyChoice>("approved");
  const [withdrawn, setWithdrawn] = useState<WithdrawnChoice>("excluded");
  const [times, setTimes] = useState("5, 20, 30, 48, 160");

  const counts: Counts = {
    approved: parseCount(text.approved),
    partly: parseCount(text.partly),
    denied: parseCount(text.denied),
    withdrawn: parseCount(text.withdrawn),
  };
  const problem = countsProblem(counts);
  const chosen = problem ? null : rates(counts, partly, withdrawn);
  const spread = problem ? null : range(counts);
  const time = parseTimes(times);

  const totalWords = [
    "fully approved",
    ...(partly === "excluded" ? [] : ["partly approved"]),
    "denied",
    ...(withdrawn === "total" ? ["withdrawn"] : []),
  ].join(" + ");

  return (
    <DemoShell>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5">
          <h3 className="text-xl font-bold text-ink">Approved and denied</h3>
          <div className="grid grid-cols-2 gap-4">
            {inputs.map((i) => (
              <Field key={i.key} id={`count-${i.key}`} label={i.label}>
                <input
                  id={`count-${i.key}`}
                  inputMode="numeric"
                  autoComplete="off"
                  value={text[i.key]}
                  onChange={(e) => setText({ ...text, [i.key]: e.target.value })}
                  className={inputClass}
                />
              </Field>
            ))}
          </div>
          <Choices
            name="partly"
            legend="Partly approved requests"
            options={[
              { value: "approved", label: "Count as approved" },
              { value: "denied", label: "Count as denied" },
              { value: "excluded", label: "Leave out" },
            ]}
            value={partly}
            onChange={setPartly}
          />
          <Choices
            name="withdrawn"
            legend="Withdrawn requests"
            options={[
              { value: "excluded", label: "Leave out" },
              { value: "total", label: "Count in the total" },
            ]}
            value={withdrawn}
            onChange={setWithdrawn}
          />
        </div>

        <div className="min-w-0 space-y-5">
          <Result warn={!chosen}>
            {chosen ? (
              <div className="space-y-3">
                <div>
                  <p className="text-2xl font-extrabold text-ink">
                    {chosen.approvedPercent} approved
                  </p>
                  <p className="text-[15px] text-ink-700">
                    {partly === "approved" ? "Fully approved + partly approved" : "Fully approved"}
                    , divided by the total: {n(chosen.approved)} ÷ {n(chosen.total)}
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-ink">{chosen.deniedPercent} denied</p>
                  <p className="text-[15px] text-ink-700">
                    {partly === "denied" ? "Denied + partly approved" : "Denied"}, divided by the
                    total: {n(chosen.denied)} ÷ {n(chosen.total)}
                  </p>
                </div>
                <p className="text-[15px] text-ink-700">Total: {totalWords}</p>
              </div>
            ) : (
              <p className="text-lg font-bold text-sand-700">
                {problem ?? "These choices leave no requests to count."}
              </p>
            )}
          </Result>

          {spread && (
            <>
              <p className="text-base text-ink-700">
                Across all six ways to count:{" "}
                <strong className="text-ink">
                  {spread.approved.low} to {spread.approved.high} approved
                </strong>{" "}
                and{" "}
                <strong className="text-ink">
                  {spread.denied.low} to {spread.denied.high} denied
                </strong>
                .
              </p>
              <div className="relative overflow-x-auto rounded-xl border border-ink-100" role="region" aria-label="Table: six ways to count" tabIndex={0}>
                <table className="w-full text-left text-[13px] text-ink-700 sm:text-[15px]">
                  <thead className="bg-ink-50 text-ink">
                    <tr>
                      {["Partly approved", "Withdrawn", "Approved", "Denied"].map((h) => (
                        <th key={h} scope="col" className="px-1 py-2.5 first:pl-2.5 font-bold sm:px-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allCombinations(counts).map((c) => (
                      <tr key={c.partly + c.withdrawn} className="border-t border-ink-100">
                        <td className="px-1 py-2.5 first:pl-2.5 sm:px-4">{partlyLabels[c.partly]}</td>
                        <td className="px-1 py-2.5 first:pl-2.5 sm:px-4">{withdrawnLabels[c.withdrawn]}</td>
                        <td className="px-1 py-2.5 first:pl-2.5 tabular-nums sm:px-4">
                          {c.rates?.approvedPercent ?? "None to count"}
                        </td>
                        <td className="px-1 py-2.5 first:pl-2.5 tabular-nums sm:px-4">
                          {c.rates?.deniedPercent ?? "None to count"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-5 border-t border-ink-100 pt-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5">
          <h3 className="text-xl font-bold text-ink">Decision times</h3>
          <Field
            id="decision-times"
            label="Hours from request to decision"
            hint="One number for each request, separated by commas."
          >
            <input
              id="decision-times"
              aria-describedby="decision-times-hint"
              autoComplete="off"
              value={times}
              onChange={(e) => setTimes(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <Result warn={"problem" in time}>
          {"problem" in time ? (
            <p className="break-words text-lg font-bold text-sand-700">{time.problem}</p>
          ) : (
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-[15px] text-ink-700">Average</dt>
                <dd className="text-xl font-extrabold text-ink">{formatHours(time.average)}</dd>
              </div>
              <div>
                <dt className="text-[15px] text-ink-700">Median (the middle value)</dt>
                <dd className="text-xl font-extrabold text-ink">{formatHours(time.median)}</dd>
              </div>
            </dl>
          )}
        </Result>
      </div>
    </DemoShell>
  );
}

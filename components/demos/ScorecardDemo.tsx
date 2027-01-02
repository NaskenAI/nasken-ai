"use client";

import { useState } from "react";
import { Choices, DemoShell, Result } from "./DemoShell";
import { checks, score, type Scorecard } from "./scorecard";
import { addProblems, deliveries, problems, type Problem } from "./scorecardData";

// Two insurers' results side by side.
function ScoreTable({ cards, label }: { cards: Scorecard[]; label: string }) {
  const rows: [string, (c: Scorecard) => string | number][] = [
    ["Records received", (c) => c.received],
    ...checks.map((k): [string, (c: Scorecard) => number] => [k.label, (c) => c.counts[k.key]]),
    ["Loaded records with no problem", (c) => c.cleanShare],
  ];
  return (
    <div className="relative overflow-x-auto rounded-xl border border-ink-100" role="region" aria-label={`Table: ${label}`} tabIndex={0}>
      <table className="w-full text-left text-[15px] text-ink-700">
        <thead className="bg-ink-50 text-ink">
          <tr>
            <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">
              Check
            </th>
            {cards.map((c) => (
              <th key={c.insurer} scope="col" className="px-3 py-2.5 font-bold sm:px-4">
                {c.insurer}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, value]) => (
            <tr key={name} className="border-t border-ink-100">
              <th scope="row" className="px-3 py-2.5 font-semibold text-ink sm:px-4">
                {name}
              </th>
              {cards.map((c) => (
                <td key={c.insurer} className="px-3 py-2.5 tabular-nums sm:px-4">
                  {value(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AffectedRecords({ card }: { card: Scorecard }) {
  return (
    <dl className="space-y-2 text-[15px]">
      {checks
        .filter((k) => card.ids[k.key].length > 0)
        .map((k) => (
          <div key={k.key}>
            <dt className="font-semibold text-ink">{k.label}</dt>
            <dd className="break-words font-mono text-sm text-ink-700">
              {card.ids[k.key].join(", ")}
            </dd>
          </div>
        ))}
    </dl>
  );
}

export default function ScorecardDemo() {
  const [insurer, setInsurer] = useState(deliveries[0].insurer);
  const [chosen, setChosen] = useState<Problem[]>([]);

  const cards = deliveries.map((d) => score(d.insurer === insurer ? addProblems(d, chosen) : d));
  const card = cards.find((c) => c.insurer === insurer) ?? cards[0];
  const found = checks.filter((k) => card.counts[k.key] > 0);

  return (
    <DemoShell>
      <p className="max-w-xl text-base text-ink-700">
        Made-up data: 12 people and 60 records from each of two insurers. It starts with no
        problems. The checks read only the data. They can&apos;t see which switches are on.
      </p>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-5">
          <Choices
            name="insurer"
            legend="Add problems to"
            options={deliveries.map((d) => ({ value: d.insurer, label: d.insurer }))}
            value={insurer}
            onChange={setInsurer}
          />
          <fieldset className="space-y-1">
            <legend className="text-[15px] font-semibold text-ink">Problems to add</legend>
            {problems.map((p) => (
              <label key={p.key} className="flex min-h-11 items-start gap-3 py-1.5">
                <input
                  type="checkbox"
                  checked={chosen.includes(p.key)}
                  onChange={(e) =>
                    setChosen(
                      e.target.checked ? [...chosen, p.key] : chosen.filter((c) => c !== p.key),
                    )
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-teal-600"
                />
                <span>
                  <span className="block text-base font-semibold text-ink">{p.label}</span>
                  <span className="block text-sm text-ink-500">{p.effect}</span>
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="min-w-0 space-y-5">
          <Result warn={found.length > 0}>
            <p className={`text-lg font-bold ${found.length > 0 ? "text-sand-700" : "text-ink"}`}>
              {found.length === 0
                ? `No problems found in ${card.insurer}'s data`
                : `Found in ${card.insurer}'s data`}
            </p>
            {found.length > 0 && (
              <ul className="text-base text-ink-700">
                {found.map((k) => (
                  <li key={k.key}>
                    {k.label}: {card.counts[k.key]}
                  </li>
                ))}
              </ul>
            )}
          </Result>
          <ScoreTable cards={cards} label="scorecard" />
          {found.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-ink">Affected records, by ID</h3>
              <AffectedRecords card={card} />
            </div>
          )}
        </div>
      </div>

      <noscript className="block">
        <div className="space-y-3">
          <p className="font-bold text-ink">
            Worked example: all six problems added to Insurer A
          </p>
          <ScoreTable
            label="worked example"
            cards={[
              score(addProblems(deliveries[0], problems.map((p) => p.key))),
              score(deliveries[1]),
            ]}
          />
        </div>
      </noscript>

      <p className="max-w-lg text-sm text-ink-500">
        Business days are Monday to Friday. Holidays aren&apos;t handled. Records set aside
        aren&apos;t included in the share of loaded records.
      </p>
    </DemoShell>
  );
}

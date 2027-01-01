// Six checks on one insurer's data. They read only what was sent, the request
// date and the opt-out list.

import type { DataRecord, Delivery } from "./scorecardData";

export type Check =
  | "missingFields"
  | "brokenLinks"
  | "duplicates"
  | "late"
  | "setAside"
  | "impossibleDates";

export const checks: { key: Check; label: string }[] = [
  { key: "missingFields", label: "Missing required fields" },
  { key: "brokenLinks", label: "Broken links" },
  { key: "duplicates", label: "Duplicates" },
  { key: "late", label: "Late records" },
  { key: "setAside", label: "Opted out: records set aside and not loaded" },
  { key: "impossibleDates", label: "Impossible dates" },
];

export type Scorecard = {
  insurer: string;
  received: number;
  loaded: number;
  counts: Record<Check, number>;
  // IDs of the affected records, by check.
  ids: Record<Check, string[]>;
  // Loaded records with none of the problems, such as "93.3%".
  cleanShare: string;
};

const required: Record<DataRecord["resourceType"], string[]> = {
  Patient: ["name", "birthDate"],
  Encounter: ["subject", "start", "description"],
  Condition: ["subject", "description"],
  Observation: ["subject", "encounter", "description", "value"],
};

const DAY_MS = 86_400_000;

// Weekdays after `from`, up to and including `to`. Holidays aren't handled.
export function businessDaysAfter(from: string, to: string): number {
  let days = 0;
  for (let t = Date.parse(from) + DAY_MS; t <= Date.parse(to); t += DAY_MS) {
    const weekday = new Date(t).getUTCDay();
    if (weekday !== 0 && weekday !== 6) days++;
  }
  return days;
}

// Everything in a record except its ID and the day it was sent.
const contents = (r: DataRecord) =>
  JSON.stringify({ ...r, id: undefined, sentOn: undefined });

const personOf = (r: DataRecord) => (r.resourceType === "Patient" ? r.id : r.subject);

export function score(d: Delivery): Scorecard {
  const optedOut = new Set(d.optedOut);
  const setAside = d.records.filter((r) => optedOut.has(personOf(r)));
  const loaded = d.records.filter((r) => !optedOut.has(personOf(r)));

  const people = new Set(loaded.filter((r) => r.resourceType === "Patient").map((r) => r.id));
  const visits = new Set(loaded.filter((r) => r.resourceType === "Encounter").map((r) => r.id));

  const missing = loaded.flatMap((r) =>
    required[r.resourceType]
      .filter((field) => !(r as unknown as Record<string, unknown>)[field])
      .map(() => r.id),
  );
  const broken = loaded.flatMap((r) => {
    const links: string[] = [];
    if (r.resourceType !== "Patient" && !people.has(r.subject)) links.push(r.id);
    if (r.resourceType === "Observation" && !visits.has(r.encounter)) links.push(r.id);
    return links;
  });
  const seen = new Set<string>();
  const duplicates = loaded.filter((r) => {
    const key = contents(r);
    if (seen.has(key)) return true;
    seen.add(key);
    return false;
  });
  const late = loaded.filter((r) => businessDaysAfter(d.requestedOn, r.sentOn) > 1);
  // ISO dates sort in date order, so comparing the text compares the dates.
  const impossible = loaded.filter((r) => r.resourceType === "Encounter" && r.start > r.sentOn);

  const idsOf = (records: DataRecord[]) => records.map((r) => r.id);
  const ids: Record<Check, string[]> = {
    missingFields: missing,
    brokenLinks: broken,
    duplicates: idsOf(duplicates),
    late: idsOf(late),
    setAside: idsOf(setAside),
    impossibleDates: idsOf(impossible),
  };
  const affected = new Set([
    ...ids.missingFields,
    ...ids.brokenLinks,
    ...ids.duplicates,
    ...ids.late,
    ...ids.impossibleDates,
  ]);
  const clean = loaded.filter((r) => !affected.has(r.id)).length;

  return {
    insurer: d.insurer,
    received: d.records.length,
    loaded: loaded.length,
    counts: {
      missingFields: missing.length,
      brokenLinks: broken.length,
      duplicates: duplicates.length,
      late: late.length,
      setAside: setAside.length,
      impossibleDates: impossible.length,
    },
    ids,
    cleanShare: loaded.length ? `${((clean * 100) / loaded.length).toFixed(1)}%` : "None loaded",
  };
}

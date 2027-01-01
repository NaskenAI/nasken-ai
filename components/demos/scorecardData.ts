// Made-up data for the scorecard demo: two insurers, 12 people and 60 records
// each. Records follow the general shape of FHIR, with plain-text descriptions
// and no licensed codes. The starting data has no problems.

type Base = {
  id: string;
  // The day the insurer sent this record.
  sentOn: string;
};

export type Person = Base & { resourceType: "Patient"; name: string; birthDate?: string };
export type Visit = Base & {
  resourceType: "Encounter";
  subject: string;
  start: string;
  description: string;
};
export type Diagnosis = Base & { resourceType: "Condition"; subject: string; description: string };
export type TestResult = Base & {
  resourceType: "Observation";
  subject: string;
  encounter: string;
  description: string;
  value: string;
};
export type DataRecord = Person | Visit | Diagnosis | TestResult;

// What one insurer sent, and what we already knew when we asked for it.
export type Delivery = {
  insurer: string;
  requestedOn: string;
  optedOut: string[];
  records: DataRecord[];
};

export type Problem =
  | "missingBirthDates"
  | "brokenLinks"
  | "duplicates"
  | "lateData"
  | "optedOut"
  | "impossibleDates";

export const problems: { key: Problem; label: string; effect: string }[] = [
  { key: "missingBirthDates", label: "Missing birth dates", effect: "Removes 3 birth dates" },
  {
    key: "brokenLinks",
    label: "Broken links",
    effect: "Points 4 test results at visits that don't exist",
  },
  { key: "duplicates", label: "Duplicates", effect: "Repeats 2 visits under new IDs" },
  {
    key: "lateData",
    label: "Late data",
    effect: "5 records arrive more than one business day after the request",
  },
  {
    key: "optedOut",
    label: "Opted-out patient",
    effect: "Includes 3 records for someone who opted out",
  },
  {
    key: "impossibleDates",
    label: "Impossible dates",
    effect: "2 visits are dated after the data was sent",
  },
];

const firstNames = [
  "Apple", "Birch", "Cedar", "Daisy", "Elm", "Fern", "Ginger", "Hazel", "Iris", "Juniper",
  "Kale", "Lemon",
];
const visitKinds = ["Office visit", "Follow-up visit", "Yearly check-up"];
const diagnoses = ["High blood pressure", "Seasonal allergies", "Asthma", "Back pain"];
const tests = [
  ["Blood sugar", "mg/dL", 90],
  ["Resting heart rate", "beats per minute", 62],
  ["Weight", "kg", 64],
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

function delivery(
  letter: "A" | "B",
  family: string,
  requestedOn: string,
  sentOn: string,
): Delivery {
  const id = (kind: string, n: number) => `${letter}-${kind}${pad(n)}`;
  const people = firstNames.map(
    (first, i): Person => ({
      resourceType: "Patient",
      id: id("P", i + 1),
      sentOn,
      name: `${first} ${family}`,
      birthDate: `${1948 + i * 4}-${pad(i + 1)}-${pad(i + 10)}`,
    }),
  );
  const visits = Array.from({ length: 18 }, (_, i): Visit => ({
    resourceType: "Encounter",
    id: id("V", i + 1),
    sentOn,
    subject: people[i % 12].id,
    start: `2026-${pad((i % 12) + 1)}-${pad(i + 5)}`,
    description: visitKinds[i % 3],
  }));
  return {
    insurer: `Insurer ${letter}`,
    requestedOn,
    optedOut: [id("P", 13)],
    records: [
      ...people,
      ...visits,
      ...people.map((p, i): Diagnosis => ({
        resourceType: "Condition",
        id: id("C", i + 1),
        sentOn,
        subject: p.id,
        description: diagnoses[i % 4],
      })),
      ...visits.map((v, i): TestResult => {
        const [description, unit, base] = tests[i % 3];
        return {
          resourceType: "Observation",
          id: id("T", i + 1),
          sentOn,
          subject: v.subject,
          encounter: v.id,
          description,
          value: `${base + i} ${unit}`,
        };
      }),
    ],
  };
}

// Insurer B was asked on a Friday and answered on the Monday, which is one
// business day.
export const deliveries: Delivery[] = [
  delivery("A", "Sample", "2027-01-11", "2027-01-12"),
  delivery("B", "Example", "2027-01-08", "2027-01-11"),
];

// Changes the data the way each problem would. Every problem uses different
// records, so the counts don't affect each other. This only edits data: the
// checks in scorecard.ts never see which problems were added.
export function addProblems(d: Delivery, chosen: Problem[]): Delivery {
  const letter = d.insurer.slice(-1);
  const ids = (kind: string, numbers: number[]) =>
    new Set(numbers.map((n) => `${letter}-${kind}${pad(n)}`));
  const has = (p: Problem) => chosen.includes(p);

  const noBirthDate = ids("P", [2, 5, 9]);
  const badLink = ids("T", [3, 7, 11, 15]);
  const repeated = ids("V", [4, 10]);
  const late = ids("C", [2, 4, 6, 8, 10]);
  const future = ids("V", [14, 17]);

  const records = d.records.flatMap((r): DataRecord[] => {
    if (r.resourceType === "Patient" && has("missingBirthDates") && noBirthDate.has(r.id)) {
      return [{ ...r, birthDate: undefined }];
    }
    if (r.resourceType === "Observation" && has("brokenLinks") && badLink.has(r.id)) {
      return [{ ...r, encounter: r.encounter.replace("-V", "-V9") }];
    }
    if (r.resourceType === "Encounter" && has("duplicates") && repeated.has(r.id)) {
      return [r, { ...r, id: r.id.replace("-V", "-V5") }];
    }
    if (r.resourceType === "Encounter" && has("impossibleDates") && future.has(r.id)) {
      return [{ ...r, start: "2027-02-15" }];
    }
    if (has("lateData") && late.has(r.id)) return [{ ...r, sentOn: "2027-01-15" }];
    return [r];
  });

  if (has("optedOut")) {
    const subject = d.optedOut[0];
    const { sentOn } = d.records[0];
    const visit = `${letter}-V19`;
    records.push(
      { resourceType: "Patient", id: subject, sentOn, name: "Maple Private", birthDate: "1970-06-15" },
      {
        resourceType: "Encounter",
        id: visit,
        sentOn,
        subject,
        start: "2026-10-02",
        description: "Office visit",
      },
      {
        resourceType: "Observation",
        id: `${letter}-T19`,
        sentOn,
        subject,
        encounter: visit,
        description: "Weight",
        value: "70 kg",
      },
    );
  }
  return { ...d, records };
}

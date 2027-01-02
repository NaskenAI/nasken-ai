// Two rules from Medicare's CPAP policy (L33718), as plain functions. The page
// shows what these return and never a typed-in result. Edge cases are listed
// at the bottom; the page and the tests both run them.

export type Verdict =
  | "fits"
  | "no-fit"
  | "needs-symptom"
  | "unclear"
  | "too-early"
  | "too-late"
  | "check-dates"
  | "invalid";

export type RuleResult = {
  verdict: Verdict;
  // A few words, shown in bold.
  title: string;
  // Why, in one or two sentences.
  detail?: string;
};

export const verdictLabels: Record<Verdict, string> = {
  fits: "Fits the rule",
  "no-fit": "Doesn't fit the rule",
  "needs-symptom": "Needs a documented symptom or condition",
  unclear: "Policy is unclear",
  "too-early": "Too early",
  "too-late": "Too late for this rule",
  "check-dates": "Check the dates",
  invalid: "Check what you entered",
};

const result = (verdict: Verdict, detail?: string): RuleResult => ({
  verdict,
  title: verdictLabels[verdict],
  detail,
});

const DAY_MS = 86_400_000;

// Days since 1970 for a "YYYY-MM-DD" calendar date, or null if it isn't a real
// date. Uses UTC, so a clock change can't make a day shorter or longer.
function dayNumber(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const ms = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return new Date(ms).toISOString().slice(0, 10) === iso ? ms / DAY_MS : null;
}

// Visit date − start date. The start date is day 0.
export function daysBetween(start: string, visit: string): number | null {
  const a = dayNumber(start);
  const b = dayNumber(visit);
  return a === null || b === null ? null : b - a;
}

// Rule A: was the follow-up visit from the 31st to the 91st day?
export function checkVisit(start: string, visit: string): RuleResult & { days: number | null } {
  const days = daysBetween(start, visit);
  if (days === null) return { ...result("invalid", "Enter both dates in full."), days };
  if (days < 0) return { ...result("check-dates", "The visit is before the start date."), days };
  if (days <= 30) return { ...result("too-early", "The window opens on day 31."), days };
  if (days <= 91) return { ...result("fits"), days };
  return {
    ...result(
      "too-late",
      "The policy has a separate path for late visits that show the device is helping.",
    ),
    days,
  };
}

// Limits that only catch typing mistakes. They aren't part of the policy. An
// event lasts at least 10 seconds, so an hour can't hold more than 360.
export const maxIndex = 360;
export const maxEvents = 10_000;

// Rule B: does the sleep test meet a threshold? The index is never rounded.
export function checkSleepTest(index: number, events: number, symptom: boolean): RuleResult {
  if (!Number.isFinite(index) || index < 0 || index > maxIndex) {
    return result("invalid", `The index must be from 0 to ${maxIndex}.`);
  }
  if (!Number.isInteger(events) || events < 0 || events > maxEvents) {
    return result(
      "invalid",
      `The number of events must be a whole number from 0 to ${maxEvents.toLocaleString("en-US")}.`,
    );
  }

  if (index >= 15) {
    if (events >= 30) return result("fits");
    if (events < 10) return result("no-fit", "There are too few events.");
    // 15 an hour for two hours is 30 events, so this test was shorter. For
    // those, the policy asks for 30 events without symptoms or 10 with.
    return symptom
      ? result(
          "unclear",
          "This means a test under two hours, which the policy covers separately.",
        )
      : result(
          "no-fit",
          "This means a test under two hours. With no symptom documented, the policy asks for 30 events.",
        );
  }
  if (index > 14) {
    return result("unclear", 'It covers "5 to 14" and "15 or more", but nothing between.');
  }
  if (index >= 5) {
    if (events < 10) return result("no-fit", "There are too few events.");
    return symptom ? result("fits") : result("needs-symptom");
  }
  return result("no-fit", "The index is below 5.");
}

// The same check on what someone typed.
export function checkSleepTestInput(
  indexText: string,
  eventsText: string,
  symptom: boolean,
): RuleResult {
  if (!/^\d+(\.\d)?$/.test(indexText.trim())) {
    return result(
      "invalid",
      "Enter the index as a number with no more than one decimal place, such as 14.6.",
    );
  }
  if (!/^\d+$/.test(eventsText.trim())) {
    return result("invalid", "Enter the number of events as a whole number, such as 60.");
  }
  return checkSleepTest(Number(indexText), Number(eventsText), symptom);
}

export type EdgeTest = { name: string; expected: Verdict; actual: Verdict };

const start = "2026-03-02";

const visitCases: [visit: string, day: number, expected: Verdict][] = [
  ["2026-04-01", 30, "too-early"],
  ["2026-04-02", 31, "fits"],
  ["2026-06-01", 91, "fits"],
  ["2026-06-02", 92, "too-late"],
];

const sleepCases: [index: number, events: number, symptom: boolean, expected: Verdict][] = [
  [15.0, 30, false, "fits"],
  [15.0, 29, true, "unclear"],
  [15.0, 29, false, "no-fit"],
  [15.0, 9, false, "no-fit"],
  [14.9, 60, true, "unclear"],
  [14.1, 60, true, "unclear"],
  [14.0, 60, true, "fits"],
  [14.0, 60, false, "needs-symptom"],
  [5.0, 10, true, "fits"],
  [5.0, 9, true, "no-fit"],
  [4.9, 40, true, "no-fit"],
];

export function runEdgeTests(): EdgeTest[] {
  return [
    ...visitCases.map(([visit, day, expected]) => {
      const r = checkVisit(start, visit);
      return {
        name: `Start ${start}, visit ${visit} (day ${day})`,
        expected,
        // A wrong day count fails the test too.
        actual: r.days === day ? r.verdict : ("invalid" as const),
      };
    }),
    ...sleepCases.map(([index, events, symptom, expected]) => ({
      name: `Index ${index.toFixed(1)}, ${events} events, ${symptom ? "symptom" : "no symptom"}`,
      expected,
      actual: checkSleepTest(index, events, symptom).verdict,
    })),
  ];
}

import { describe, expect, it } from "vitest";
import {
  allCombinations,
  countsProblem,
  formatHours,
  noDecided,
  parseCount,
  parseTimes,
  range,
  rates,
} from "./metrics";
import { checkSleepTest, checkSleepTestInput, checkVisit, runEdgeTests } from "./policyRules";
import { businessDaysAfter, score, type Check } from "./scorecard";
import { addProblems, deliveries, type Problem } from "./scorecardData";

describe("policy to rules", () => {
  it.each(runEdgeTests())("$name: $expected", ({ actual, expected }) => {
    expect(actual).toBe(expected);
  });

  it("keeps the number of edge tests named on the page", () => {
    expect(runEdgeTests()).toHaveLength(15);
  });

  it("handles the start date, earlier visits and dates that don't exist", () => {
    expect(checkVisit("2026-03-02", "2026-03-02")).toMatchObject({ days: 0, verdict: "too-early" });
    expect(checkVisit("2026-03-02", "2026-03-01")).toMatchObject({ days: -1, verdict: "check-dates" });
    for (const bad of ["", "2026-02-30", "2026-3-2", "+012026-01-01"]) {
      expect(checkVisit("2026-03-02", bad).verdict).toBe("invalid");
    }
  });

  it("gives every index, event count and answer in range a result", () => {
    for (let i = 0; i <= 400; i++) {
      for (const events of [0, 9, 10, 29, 30, 500]) {
        for (const symptom of [true, false]) {
          expect(checkSleepTest(i / 10, events, symptom).verdict).not.toBe("invalid");
        }
      }
    }
  });

  it("rejects bad input with a message and never rounds", () => {
    for (const [index, events] of [
      ["", "60"], ["-1", "60"], ["abc", "60"], ["14.95", "60"], ["1e3", "60"], ["999999", "60"],
      ["15", ""], ["15", "-5"], ["15", "9.5"], ["15", "99999999999"],
    ]) {
      const r = checkSleepTestInput(index, events, true);
      expect(r.verdict).toBe("invalid");
      expect(r.detail).toBeTruthy();
    }
    expect(checkSleepTestInput("14.9", "60", true).verdict).toBe("unclear");
  });
});

describe("payer data scorecard", () => {
  const expected: [Problem, Check, number][] = [
    ["missingBirthDates", "missingFields", 3],
    ["brokenLinks", "brokenLinks", 4],
    ["duplicates", "duplicates", 2],
    ["lateData", "late", 5],
    ["optedOut", "setAside", 3],
    ["impossibleDates", "impossibleDates", 2],
  ];
  const zero = Object.fromEntries(expected.map(([, check]) => [check, 0]));

  describe.each(deliveries)("$insurer", (d) => {
    it("starts with 12 people, 60 records and no problems", () => {
      expect(d.records.filter((r) => r.resourceType === "Patient")).toHaveLength(12);
      expect(d.records).toHaveLength(60);
      expect(new Set(d.records.map((r) => r.id)).size).toBe(60);
      expect(score(d)).toMatchObject({ counts: zero, cleanShare: "100.0%", loaded: 60 });
    });

    it.each(expected)("%s raises only its own count", (problem, check, count) => {
      const s = score(addProblems(d, [problem]));
      expect(s.counts).toEqual({ ...zero, [check]: count });
      expect(new Set(s.ids[check]).size).toBe(count);
    });

    it("finds all six together", () => {
      const s = score(addProblems(d, expected.map(([p]) => p)));
      expect(s.counts).toEqual(Object.fromEntries(expected.map(([, c, n]) => [c, n])));
      // 60 + 2 repeats loaded, 16 of them with a problem.
      expect(s).toMatchObject({ received: 65, loaded: 62, cleanShare: "74.2%" });
    });

    it("finds every pair of problems", () => {
      for (const [p1, c1, n1] of expected) {
        for (const [p2, c2, n2] of expected) {
          expect(score(addProblems(d, [p1, p2])).counts).toEqual({ ...zero, [c1]: n1, [c2]: n2 });
        }
      }
    });

    it("doesn't change the original data", () => {
      addProblems(d, expected.map(([p]) => p));
      expect(score(d).counts).toEqual(zero);
    });
  });

  it("counts Monday to Friday", () => {
    expect(businessDaysAfter("2027-01-08", "2027-01-11")).toBe(1); // Friday to Monday
    expect(businessDaysAfter("2027-01-08", "2027-01-10")).toBe(0);
    expect(businessDaysAfter("2027-01-11", "2027-01-13")).toBe(2);
  });
});

describe("metrics kit", () => {
  const counts = { approved: 80, partly: 6, denied: 10, withdrawn: 4 };

  it("matches the worked example", () => {
    expect(
      allCombinations(counts).map((c) => [
        c.partly, c.withdrawn, c.rates?.approvedPercent, c.rates?.deniedPercent,
      ]),
    ).toEqual([
      ["approved", "excluded", "89.6%", "10.4%"],
      ["approved", "total", "86.0%", "10.0%"],
      ["denied", "excluded", "83.3%", "16.7%"],
      ["denied", "total", "80.0%", "16.0%"],
      ["excluded", "excluded", "88.9%", "11.1%"],
      ["excluded", "total", "85.1%", "10.6%"],
    ]);
    expect(range(counts)).toEqual({
      approved: { low: "80.0%", high: "89.6%" },
      denied: { low: "10.0%", high: "16.7%" },
    });
  });

  it("gives a message, not NaN, when there is nothing to count", () => {
    const none = { approved: 0, partly: 0, denied: 0, withdrawn: 0 };
    expect(countsProblem(none)).toBe(noDecided);
    expect(countsProblem({ ...none, withdrawn: 4 })).toBe(noDecided);
    expect(range(none)).toBeNull();
    // Only partly approved requests, left out of the count.
    expect(rates({ ...none, partly: 5 }, "excluded", "excluded")).toBeNull();
  });

  it("rejects empty, negative, decimal and very large counts", () => {
    for (const bad of ["", "-1", "1.5", "abc", "1e5", "999999999999"]) {
      expect(countsProblem({ ...counts, approved: parseCount(bad) })).toMatch(/whole numbers/);
    }
  });

  it("works out decision times", () => {
    const show = (text: string) => {
      const t = parseTimes(text);
      if ("problem" in t) throw new Error(t.problem);
      return [formatHours(t.average), formatHours(t.median)];
    };
    expect(show("5, 20, 30, 48, 160")).toEqual(["52.6 hours (2.2 days)", "30 hours (1.3 days)"]);
    expect(show("2, 6, 9, 20")).toEqual(["9.3 hours", "7.5 hours"]);
    expect(show("23.9")[0]).toBe("23.9 hours");
    expect(show("0.01")[0]).toBe("under 0.1 hours");
    expect(show("1")[0]).toBe("1 hour");
  });

  it("explains times it can't use", () => {
    for (const bad of ["", " , ", "-5", "5, abc", "5; 6", "99999999999"]) {
      expect(parseTimes(bad)).toHaveProperty("problem");
    }
  });
});

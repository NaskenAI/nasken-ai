// Prior authorization percentages and decision times, as plain functions.

export type Counts = { approved: number; partly: number; denied: number; withdrawn: number };
export type PartlyChoice = "approved" | "denied" | "excluded";
export type WithdrawnChoice = "excluded" | "total";

export const partlyLabels: Record<PartlyChoice, string> = {
  approved: "As approved",
  denied: "As denied",
  excluded: "Left out",
};
export const withdrawnLabels: Record<WithdrawnChoice, string> = {
  excluded: "Left out",
  total: "In the total",
};

export const maxCount = 100_000_000;

export type Rates = {
  approved: number;
  denied: number;
  total: number;
  // One decimal place, such as "89.6%".
  approvedPercent: string;
  deniedPercent: string;
};

const tenths = (part: number, total: number) => Math.round((part * 1000) / total);
const percent = (t: number) => `${(t / 10).toFixed(1)}%`;

// null when no requests are left to count.
export function rates(c: Counts, partly: PartlyChoice, withdrawn: WithdrawnChoice): Rates | null {
  const approved = c.approved + (partly === "approved" ? c.partly : 0);
  const denied = c.denied + (partly === "denied" ? c.partly : 0);
  const total = approved + denied + (withdrawn === "total" ? c.withdrawn : 0);
  if (approved + denied === 0) return null;
  return {
    approved,
    denied,
    total,
    approvedPercent: percent(tenths(approved, total)),
    deniedPercent: percent(tenths(denied, total)),
  };
}

export const noDecided = "Enter at least one decided request.";

export function countsProblem(c: Counts): string | null {
  const values = [c.approved, c.partly, c.denied, c.withdrawn];
  if (values.some((v) => !Number.isInteger(v) || v < 0 || v > maxCount)) {
    return `Enter whole numbers from 0 to ${maxCount.toLocaleString("en-US")}.`;
  }
  return c.approved + c.partly + c.denied === 0 ? noDecided : null;
}

// "" and "1.5" and "-3" all become NaN, which countsProblem reports.
export const parseCount = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text) : NaN);

export type Combination = { partly: PartlyChoice; withdrawn: WithdrawnChoice; rates: Rates | null };

export function allCombinations(c: Counts): Combination[] {
  return (["approved", "denied", "excluded"] as const).flatMap((partly) =>
    (["excluded", "total"] as const).map((withdrawn) => ({
      partly,
      withdrawn,
      rates: rates(c, partly, withdrawn),
    })),
  );
}

// Lowest and highest percentages across the combinations that can be counted.
export function range(c: Counts) {
  const counted = allCombinations(c).flatMap((x) => x.rates ?? []);
  if (counted.length === 0) return null;
  const span = (values: number[]) => ({
    low: percent(Math.min(...values)),
    high: percent(Math.max(...values)),
  });
  return {
    approved: span(counted.map((r) => tenths(r.approved, r.total))),
    denied: span(counted.map((r) => tenths(r.denied, r.total))),
  };
}

export const maxHours = 100_000;
export const maxTimes = 1_000;

export type Times = { count: number; average: number; median: number };

export function parseTimes(text: string): Times | { problem: string } {
  const parts = text.split(",").map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) return { problem: "Enter at least one time in hours." };
  if (parts.length > maxTimes) {
    return { problem: `Enter no more than ${maxTimes.toLocaleString("en-US")} times.` };
  }
  const bad = parts.find((p) => !/^\d+(\.\d+)?$/.test(p) || Number(p) > maxHours);
  if (bad !== undefined) {
    const shown = bad.length > 20 ? `${bad.slice(0, 20)}…` : bad;
    return {
      problem: `"${shown}" isn't a time we can use. Enter hours from 0 to ${maxHours.toLocaleString("en-US")}, separated by commas.`,
    };
  }
  const sorted = parts.map(Number).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return {
    count: sorted.length,
    average: sorted.reduce((a, b) => a + b, 0) / sorted.length,
    median: sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2,
  };
}

const oneDecimal = (n: number) =>
  (Math.round(n * 10) / 10).toLocaleString("en-US", { maximumFractionDigits: 1 });

// Always in hours, with days beside anything of a day or more. A time under 24
// hours never reads as "0 days".
export function formatHours(hours: number): string {
  if (hours > 0 && hours < 0.1) return "under 0.1 hours";
  const text = `${oneDecimal(hours)} ${oneDecimal(hours) === "1" ? "hour" : "hours"}`;
  if (hours < 24) return text;
  const days = oneDecimal(hours / 24);
  return `${text} (${days} ${days === "1" ? "day" : "days"})`;
}

import type { ReactNode } from "react";

// Shared parts of the three demos.

export const inputClass =
  "min-h-11 w-full rounded-lg border border-ink-400 bg-white px-3 text-base text-ink";

export function DemoShell({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-8 rounded-2xl border border-ink-200 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[13px] font-semibold text-teal-700">
          Early demo
        </span>
        <p className="text-[15px] text-ink-600">
          Runs in your browser. Nothing you enter is sent or saved.
        </p>
      </div>
      <noscript className="block">
        <p className="rounded-lg bg-ink-50 p-4 text-[15px] text-ink-700">
          The controls need JavaScript. Without it, this page shows a worked example.
        </p>
      </noscript>
      {children}
    </div>
  );
}

export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-500">
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}

// A group of radio buttons.
export function Choices<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="space-y-1.5">
      <legend className="text-[15px] font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-x-5">
        {options.map((o) => (
          <label key={o.value} className="inline-flex min-h-11 items-center gap-2 text-base text-ink-700">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="h-4 w-4 accent-teal-600"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Results are read out by screen readers when they change. `warn` marks a
// failed check, a problem or a bad input. The words always say so too.
export function Result({ warn = false, children }: { warn?: boolean; children: ReactNode }) {
  return (
    <div
      role="status"
      className={`rounded-xl border-l-4 px-5 py-4 ${
        warn ? "border-sand-400 bg-sand-50" : "border-teal-500 bg-ink-50"
      }`}
    >
      {children}
    </div>
  );
}

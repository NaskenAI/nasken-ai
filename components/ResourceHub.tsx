"use client";

import { useEffect, useState } from "react";
import {
  audienceLabels,
  formatDate,
  type Resource,
  type ResourceAudience,
  type ResourceType,
  typeLabels,
} from "@/components/siteData";
import { SmallLabel, SmartLink } from "@/components/ui";

type Filters = { type: ResourceType | null; audience: ResourceAudience | null };

const none: Filters = { type: null, audience: null };

const readFilters = (): Filters => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("type") ?? "";
  const audience = params.get("audience") ?? "";
  return {
    type: type in typeLabels ? (type as ResourceType) : null,
    audience: audience in audienceLabels ? (audience as ResourceAudience) : null,
  };
};

const actionLabel = (r: Resource) => {
  if (r.type === "guide") return "Read guide";
  if (r.type === "tool") return "View on GitHub";
  return `Download template (.${r.href.split(".").pop()})`;
};

const actionClass =
  "inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-600 px-5 text-[15px] font-semibold text-teal-700 transition-colors hover:bg-teal-50";

export function ResourceAction({ item }: { item: Resource }) {
  const label = (
    <>
      {actionLabel(item)}
      <span className="sr-only">: {item.title}</span>
    </>
  );
  // A template is a file, not a page, so it needs a plain download link.
  return item.type === "template" ? (
    <a href={item.href} download className={actionClass}>
      {label}
    </a>
  ) : (
    <SmartLink href={item.href} className={actionClass}>
      {label}
    </SmartLink>
  );
}

export function ResourceMeta({ item }: { item: Resource }) {
  return (
    <p className="text-sm leading-relaxed text-ink-500">
      By {item.author} · Published {formatDate(item.published)} · Last reviewed{" "}
      {formatDate(item.lastReviewed)}
    </p>
  );
}

function FilterRow<T extends string>({
  label,
  options,
  total,
  selected,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string; count: number }[];
  total: number;
  selected: T | null;
  onSelect: (value: T | null) => void;
}) {
  const all = [{ value: null, label: "All", count: total }, ...options];
  return (
    <div role="group" aria-label={`Filter by ${label.toLowerCase()}`} className="space-y-2">
      <SmallLabel>{label}</SmallLabel>
      <div className="flex flex-wrap gap-2">
        {all.map((o) => {
          const pressed = selected === o.value;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => onSelect(o.value)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] font-semibold transition-colors ${
                pressed
                  ? "border-ink bg-ink text-white"
                  : "border-ink-200 bg-white text-ink hover:border-teal-500"
              }`}
            >
              {o.label} ({o.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}

// The server sends the full list, so everything shows without JavaScript. The
// filters in the address (?type=&audience=) are applied once the page loads.
export default function ResourceHub({ items }: { items: Resource[] }) {
  const [filters, setFilters] = useState<Filters>(none);

  useEffect(() => {
    const sync = () => setFilters(readFilters());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const update = (next: Filters) => {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.type) params.set("type", next.type);
    if (next.audience) params.set("audience", next.audience);
    const query = params.toString();
    window.history.pushState(null, "", query ? `?${query}` : window.location.pathname);
  };

  // Counts come from the data, and a filter with no items is hidden.
  const types = (Object.keys(typeLabels) as ResourceType[])
    .map((value) => ({
      value,
      label: typeLabels[value].many,
      count: items.filter((r) => r.type === value).length,
    }))
    .filter((o) => o.count > 0);
  const audiences = (Object.keys(audienceLabels) as ResourceAudience[])
    .map((value) => ({
      value,
      label: audienceLabels[value],
      count: items.filter((r) => r.audiences.includes(value)).length,
    }))
    .filter((o) => o.count > 0);

  const shown = items.filter(
    (r) =>
      (!filters.type || r.type === filters.type) &&
      (!filters.audience || r.audiences.includes(filters.audience)),
  );

  return (
    <div className="space-y-8">
      <noscript>
        <style>{".needs-js{display:none}"}</style>
      </noscript>
      <div className="needs-js space-y-5">
        <FilterRow
          label="Type"
          options={types}
          total={items.length}
          selected={filters.type}
          onSelect={(type) => update({ ...filters, type })}
        />
        <FilterRow
          label="Audience"
          options={audiences}
          total={items.length}
          selected={filters.audience}
          onSelect={(audience) => update({ ...filters, audience })}
        />
      </div>

      <p role="status" className="text-[15px] font-semibold text-ink-700">
        Showing {shown.length} of {items.length}
      </p>

      {shown.length === 0 ? (
        <div className="space-y-2 rounded-xl border border-ink-100 bg-ink-50 p-8">
          <p className="text-lg font-bold text-ink">Nothing matches these filters</p>
          <a
            href="/resources"
            onClick={(e) => {
              e.preventDefault();
              update(none);
            }}
            className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
          >
            Show all
          </a>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => (
            <li
              key={r.href}
              className="flex flex-col items-start gap-3 rounded-xl border border-ink-100 bg-white p-7"
            >
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-teal-700">
                {typeLabels[r.type].one}
                {r.status && ` · ${r.status}`}
              </p>
              <h3 className="text-xl font-bold leading-snug text-ink">{r.title}</h3>
              <p className="text-base leading-relaxed text-ink-700">{r.description}</p>
              <ul aria-label="Audience" className="flex flex-wrap gap-2">
                {r.audiences.map((a) => (
                  <li
                    key={a}
                    className="rounded-full bg-ink-50 px-2.5 py-1 text-[13px] font-semibold text-ink-600"
                  >
                    {audienceLabels[a]}
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-4 pt-1">
                <ResourceMeta item={r} />
                <ResourceAction item={r} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

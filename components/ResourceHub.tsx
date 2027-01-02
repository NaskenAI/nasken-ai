"use client";

import { type ReactNode, useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Download, Search } from "lucide-react";
import { resourceSlug, type TopicKey, topicOf, topics } from "@/components/resourceTopics";
import {
  audienceLabels,
  formatDate,
  type Resource,
  type ResourceAudience,
  type ResourceType,
  typeLabels,
} from "@/components/siteData";
import { SmartLink } from "@/components/ui";

type Filters = {
  topic: TopicKey | null;
  type: ResourceType | null;
  audience: ResourceAudience | null;
  q: string;
};

const none: Filters = { topic: null, type: null, audience: null, q: "" };

const readFilters = (): Filters => {
  const params = new URLSearchParams(window.location.search);
  const topic = params.get("topic") ?? "";
  const type = params.get("type") ?? "";
  const audience = params.get("audience") ?? "";
  return {
    topic: topic in topics ? (topic as TopicKey) : null,
    type: type in typeLabels ? (type as ResourceType) : null,
    audience: audience in audienceLabels ? (audience as ResourceAudience) : null,
    q: params.get("q") ?? "",
  };
};

const address = (f: Filters) => {
  const params = new URLSearchParams();
  if (f.topic) params.set("topic", f.topic);
  if (f.type) params.set("type", f.type);
  if (f.audience) params.set("audience", f.audience);
  if (f.q.trim()) params.set("q", f.q.trim());
  const query = params.toString();
  return query ? `?${query}` : window.location.pathname;
};

// "Word" and "Excel" say more to most people than .docx and .xlsx.
const fileKind = (href: string) => (href.endsWith(".docx") ? "Word" : "Excel");

const actionLabel = (r: Resource) => {
  if (r.type === "guide") return "Read guide";
  if (r.type === "tool") return r.href.startsWith("http") ? "View on GitHub" : "See the tool";
  return `Download ${fileKind(r.href)}`;
};

// `stretched` makes the whole card the link, while the link text stays short.
export function ResourceAction({
  item,
  stretched = false,
  className = "text-teal-700 group-hover:text-teal-800",
}: {
  item: Resource;
  stretched?: boolean;
  className?: string;
}) {
  const Icon =
    item.type === "template" ? Download : item.href.startsWith("http") ? ArrowUpRight : ArrowRight;
  const classes = `inline-flex min-h-11 items-center gap-2 text-base font-bold ${className} ${
    stretched ? "after:absolute after:inset-0 after:rounded-2xl after:content-['']" : ""
  }`;
  const label = (
    <>
      {actionLabel(item)}
      <span className="sr-only">: {item.title}</span>
      <Icon size={17} aria-hidden="true" />
    </>
  );
  // A template is a file, not a page, so it needs a plain download link.
  return item.type === "template" ? (
    <a href={item.href} download className={classes}>
      {label}
    </a>
  ) : (
    <SmartLink href={item.href} className={classes}>
      {label}
    </SmartLink>
  );
}

function Select<T extends string>({
  id,
  label,
  all,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  all: string;
  options: { value: T; label: string; count: number }[];
  value: T | null;
  onChange: (value: T | null) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold text-ink-600">
        {label}
      </label>
      <select
        id={id}
        value={value ?? ""}
        onChange={(e) => onChange((e.target.value || null) as T | null)}
        className="min-h-11 rounded-lg border border-ink-300 bg-white px-3 text-base font-semibold text-ink"
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label} ({o.count})
          </option>
        ))}
      </select>
    </div>
  );
}

// The server sends the full list and the pictures, so everything shows without
// JavaScript. The filters in the address are applied once the page loads.
export default function ResourceHub({
  items,
  covers,
}: {
  items: Resource[];
  covers: Record<string, ReactNode>;
}) {
  const [filters, setFilters] = useState<Filters>(none);

  useEffect(() => {
    const sync = () => setFilters(readFilters());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const update = (next: Filters) => {
    setFilters(next);
    window.history.pushState(null, "", address(next));
  };

  // Typing replaces the address, so Back doesn't step through every letter.
  const search = (q: string) => {
    const next = { ...filters, q };
    setFilters(next);
    window.history.replaceState(null, "", address(next));
  };

  // Counts come from the data, and a filter with no items is hidden.
  const topicOptions = (Object.keys(topics) as TopicKey[])
    .map((value) => ({
      value,
      label: topics[value].label,
      count: items.filter((r) => topicOf(r.href) === value).length,
    }))
    .filter((o) => o.count > 0);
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

  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter((r) => {
    const text = [
      r.title,
      r.description,
      // The address has words the title may not, such as "consent".
      resourceSlug(r.href).replace(/-/g, " "),
      typeLabels[r.type].one,
      topics[topicOf(r.href)].label,
      ...r.audiences.map((a) => audienceLabels[a]),
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!filters.topic || topicOf(r.href) === filters.topic) &&
      (!filters.type || r.type === filters.type) &&
      (!filters.audience || r.audiences.includes(filters.audience)) &&
      words.every((w) => text.includes(w))
    );
  });
  const filtered = shown.length !== items.length;

  return (
    <div className="space-y-7">
      <noscript>
        <style>{".needs-js{display:none!important}"}</style>
      </noscript>

      <div className="needs-js space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {[{ value: null, label: "All", count: items.length }, ...topicOptions].map((o) => {
              const pressed = filters.topic === o.value;
              return (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => update({ ...filters, topic: o.value })}
                  className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-[15px] font-semibold transition-colors ${
                    pressed
                      ? "border-ink bg-ink text-white"
                      : "border-ink-200 bg-white text-ink hover:border-ink-500"
                  }`}
                >
                  {o.value && (
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-full ${pressed ? "ring-2 ring-white" : ""}`}
                      style={{ backgroundColor: topics[o.value].dot }}
                    />
                  )}
                  {o.label}
                  <span className={pressed ? "text-ink-100" : "text-ink-500"}>{o.count}</span>
                </button>
              );
            })}
          </div>
          <div className="relative w-full lg:w-72">
            <label htmlFor="resource-search" className="sr-only">
              Search resources
            </label>
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-500"
            />
            <input
              id="resource-search"
              type="search"
              value={filters.q}
              onChange={(e) => search(e.target.value)}
              placeholder="Search resources"
              autoComplete="off"
              className="min-h-11 w-full rounded-lg border border-ink-300 bg-white pl-11 pr-3 text-base text-ink placeholder:text-ink-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p role="status" className="text-[15px] font-semibold text-ink-700">
            {filtered ? `Showing ${shown.length} of ${items.length}` : `${items.length} resources`}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Select
              id="resource-type"
              label="Type"
              all="All types"
              options={types}
              value={filters.type}
              onChange={(type) => update({ ...filters, type })}
            />
            <Select
              id="resource-audience"
              label="For"
              all="Everyone"
              options={audiences}
              value={filters.audience}
              onChange={(audience) => update({ ...filters, audience })}
            />
          </div>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="space-y-2 rounded-2xl bg-teal-50 p-8">
          <p className="text-lg font-bold text-ink">Nothing matches your search or filters</p>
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
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => {
            const topic = topics[topicOf(r.href)];
            return (
              <li
                key={r.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-shadow focus-within:shadow-lg hover:shadow-lg"
              >
                {covers[r.href]}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p
                    className="flex flex-wrap items-center gap-x-2 text-[15px] font-bold"
                    style={{ color: topic.deep }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: topic.dot }}
                    />
                    {topic.label}
                    <span className="font-semibold text-ink-500">
                      {typeLabels[r.type].one}
                      {r.status && `, ${r.status.toLowerCase()}`}
                    </span>
                  </p>
                  <h3 className="text-xl font-bold leading-snug text-ink">{r.title}</h3>
                  <p className="text-base leading-relaxed text-ink-700">{r.description}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-2">
                    <ResourceAction item={r} stretched />
                    <p className="text-sm text-ink-500">
                      Reviewed{" "}
                      <time dateTime={r.lastReviewed}>
                        {formatDate(r.lastReviewed).replace(/^(\w{3})\w*/, "$1")}
                      </time>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

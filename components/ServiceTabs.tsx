"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/components/servicesData";
import { serviceIcons } from "@/components/serviceIcons";

// Home-page services explorer: one tab per published service instead of
// long blocks. /services keeps the full blocks. Follows the WAI-ARIA tabs pattern
// (arrow keys, Home/End, roving tabindex).
export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  const focusTab = (i: number) => {
    const next = (i + services.length) % services.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: services.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      focusTab(keys[e.key]);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Services"
        className="grid sm:grid-cols-3 gap-2 p-1.5 bg-ink-50 border border-ink-100 rounded-md"
      >
        {services.map((svc, i) => {
          const Icon = serviceIcons[svc.slug];
          const selected = i === active;
          return (
            <button
              key={svc.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${svc.slug}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${svc.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`flex items-center gap-3 text-left px-3 py-3 sm:px-4 rounded-xl text-sm font-medium transition-all ${
                selected
                  ? "bg-white text-ink ring-1 ring-ink-200"
                  : "text-ink-500 hover:text-ink-800 hover:bg-white/60"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  selected ? "bg-teal-500 text-white" : "bg-white text-ink-400 border border-ink-100"
                }`}
              >
                <Icon size={16} strokeWidth={2} />
              </span>
              <span className="leading-snug">{svc.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={s.slug}
        id={`panel-${s.slug}`}
        role="tabpanel"
        aria-labelledby={`tab-${s.slug}`}
        tabIndex={0}
        className="mt-6 grid lg:grid-cols-12 gap-8 lg:gap-12 bg-white border border-ink-100 rounded-md p-6 sm:p-8 md:p-10"
      >
        <div className="lg:col-span-5">
          <p className="font-display text-xl font-semibold text-teal-700 mb-3">
            {String(active + 1).padStart(2, "0")}
            <span className="text-ink-300"> / {String(services.length).padStart(2, "0")}</span>
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-[1.15] text-balance">
            {s.title}
          </h3>
          <p className="mt-3 text-base text-ink-500 leading-relaxed">
            {s.description}
          </p>
          <ul className="mt-6 space-y-2.5">
            {s.deliverables.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-sm text-ink-700 leading-relaxed"
              >
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-current text-teal-700" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-500 leading-relaxed">
            <span className="font-semibold">Suits: </span>
            {s.suits}
          </p>
          <Link
            href={`/services#${s.slug}`}
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-700"
          >
            Service details
            <ArrowRight size={16} className="transition-transform" />
          </Link>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3 content-start">
          {s.subServices.map((sub) => (
            <div
              key={sub.title}
              className="bg-ink-50/50 border border-ink-100 rounded-md p-5 hover:border-teal-200 hover:bg-white transition-all"
            >
              <h4 className="font-display text-lg font-semibold text-ink leading-snug">
                {sub.title}
              </h4>
              <p className="mt-2 text-sm text-ink-500 leading-relaxed">{sub.line}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {sub.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-sm bg-teal-50 border border-teal-100 text-xs font-medium text-teal-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

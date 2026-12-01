import { Check } from "lucide-react";
import { services } from "@/components/servicesData";
import { serviceIcons } from "@/components/serviceIcons";

// One block per service: summary and key points on one side, three
// sub-service cards on the other, alternating sides on desktop.
export default function ServiceBlocks() {
  return (
    <div className="divide-y divide-ink-100 border-y border-ink-100">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.slug];
        return (
        <div
          key={s.slug}
          data-reveal
          id={s.slug}
          className="scroll-mt-24 grid lg:grid-cols-12 gap-8 lg:gap-12 py-12 md:py-14"
        >
          <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 border border-teal-100 flex items-center justify-center">
                <Icon size={18} className="text-teal-600" strokeWidth={1.8} />
              </span>
              <span className="font-display text-xl font-semibold text-teal-600">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight leading-[1.15] text-balance">
              {s.title}
            </h3>
            <p className="mt-3 text-base text-ink-500 leading-relaxed">
              {s.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {s.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-sm text-ink-700 leading-relaxed"
                >
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-teal-600"
                    strokeWidth={2.5}
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`lg:col-span-7 grid sm:grid-cols-3 gap-3 content-start ${
              i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-6"
            }`}
          >
            {s.subServices.map((sub) => (
              <div
                key={sub.title}
                className="bg-white border border-ink-100 rounded-2xl p-5 hover:border-teal-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/5 transition-all"
              >
                <h4 className="font-display text-lg font-semibold text-ink tracking-tight leading-snug">
                  {sub.title}
                </h4>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                  {sub.line}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sub.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-100 text-[11px] font-medium text-teal-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        );
      })}
    </div>
  );
}

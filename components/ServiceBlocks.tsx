import { services } from "@/components/servicesData";
import { serviceIcons } from "@/components/serviceIcons";
import ServiceDemoLink from "@/components/ServiceDemoLink";

// One block per published service: what it is, typical deliverables, who it
// suits and a demo link on one side, three sub-service cards on the other,
// alternating sides on desktop.
export default function ServiceBlocks() {
  return (
    <div className="divide-y divide-ink-100 border-y border-ink-100">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.slug];
        return (
        <div
          key={s.slug}
          id={s.slug}
          className="scroll-mt-24 grid lg:grid-cols-12 gap-8 lg:gap-12 py-12 md:py-14"
        >
          <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="shrink-0">
                <Icon size={18} className="text-teal-700" strokeWidth={1.8} />
              </span>
              <span className="font-display text-xl font-semibold text-teal-700">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-[1.15] text-balance">
              {s.title}
            </h3>
            <p className="mt-3 text-base text-ink-500 leading-relaxed">
              {s.description}
            </p>
            <h4 className="mt-6 mb-3 text-sm text-ink-500 font-semibold">
              Typical deliverables
            </h4>
            <ul className="space-y-2.5">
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
            <h4 className="mt-6 mb-1.5 text-sm text-ink-500 font-semibold">
              Who it suits
            </h4>
            <p className="text-sm text-ink-700 leading-relaxed">{s.suits}</p>
            <ServiceDemoLink demo={s.demo} />
          </div>

          <div
            className={`lg:col-span-7 grid sm:grid-cols-3 gap-3 content-start ${
              i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-6"
            }`}
          >
            {s.subServices.map((sub) => (
              <div
                key={sub.title}
                className="bg-white border border-ink-100 rounded-md p-5 hover:border-teal-200 hover:shadow-teal-500/5 transition-all"
              >
                <h4 className="font-display text-lg font-semibold text-ink leading-snug">
                  {sub.title}
                </h4>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                  {sub.line}
                </p>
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
        );
      })}
    </div>
  );
}

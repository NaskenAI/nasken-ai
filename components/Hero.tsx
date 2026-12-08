import { company, external } from "@/components/company";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08] text-balance">
            AI, software engineering and cloud consulting
          </h1>

          <p className="mt-6 text-lg text-ink-300 leading-relaxed">
            Nasken is an AI, software engineering and cloud consulting company based in Boston,
            working with clients worldwide. We help companies design, build and review AI and
            cloud systems that hold up in daily use, inside their own cloud accounts.
          </p>

          <div className="mt-9">
            <a
              href={company.booking}
              {...external}
              className="inline-flex items-center bg-teal-500 text-white px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-teal-400 transition-colors"
            >
              Book a 30-minute call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

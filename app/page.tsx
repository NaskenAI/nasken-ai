import Hero from "@/components/Hero";
import { services, technologies } from "@/components/servicesData";
import { company, external } from "@/components/company";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-[1.1]">
              Services
            </h2>
          </div>

          <ul className="divide-y divide-ink-100 border-y border-ink-100">
            {services.map((s) => (
              <li key={s.slug} id={s.slug} className="scroll-mt-24 py-6 md:grid md:grid-cols-12 md:gap-8">
                <h3 className="md:col-span-4 font-display text-xl font-semibold text-ink tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 md:mt-0 md:col-span-8 text-base text-ink-600 leading-relaxed">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-3xl text-lg text-ink-600 leading-relaxed">
            We work with startups, scale-ups and established companies. Healthcare work,
            including EHR integration, FHIR engineering and clinical AI evaluation, is handled
            by our healthcare practice,{" "}
            <a href={company.healthSite} {...external} className="text-teal-700 underline underline-offset-4 hover:text-teal-800">
              Nasken Health
            </a>
            .
          </p>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-16 md:py-20 border-y border-ink-100 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="text-xl font-semibold text-ink mb-6">Platforms</h2>
          <p className="text-base text-ink-600">{technologies.join(", ")}.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-[1.1]">
            Contact
          </h2>
          <p className="mt-5 text-lg text-ink-600 leading-relaxed">
            Email{" "}
            <a href={`mailto:${company.email}`} className="text-teal-700 underline underline-offset-4 hover:text-teal-800">
              {company.email}
            </a>{" "}
            or book a 30-minute call.
          </p>
          <a
            href={company.booking}
            {...external}
            className="mt-6 inline-flex items-center bg-teal-600 text-white px-6 py-3.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors"
          >
            Book a 30-minute call
          </a>
        </div>
      </section>
    </>
  );
}

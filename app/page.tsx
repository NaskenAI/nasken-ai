import Link from "next/link";
import Hero from "@/components/Hero";
import { services } from "@/components/servicesData";
import { company, external } from "@/components/company";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="services" aria-labelledby="services-heading" className="border-t border-line">
        <div className="container-content py-12 sm:py-16">
          <h2 id="services-heading">Services</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {services.map((s) => (
              <li key={s.slug} id={s.slug} className="py-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
                <h3>{s.title}</h3>
                <p className="mt-2 text-ink-muted md:mt-0">{s.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-ink-muted">
            We work with startups, scale-ups and established companies. Healthcare work, including
            EHR integration, FHIR engineering and clinical AI evaluation, is handled by our
            healthcare practice,{" "}
            <a href={company.healthSite} {...external} className="link">
              Nasken Health
            </a>
            .
          </p>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="border-t border-line">
        <div className="container-content py-12 sm:py-16">
          <h2 id="about-heading">About Nasken</h2>
          <p className="mt-4 max-w-prose text-ink-muted">
            Sandesh GV founded Nasken in 2025. He has worked as a software engineer for more than
            13 years, at Bosch, Oracle and Meta. Nasken is an NVIDIA Inception member.
          </p>
          <p className="mt-4">
            <Link href="/about" className="link">
              More about Nasken
            </Link>
          </p>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="border-t border-line">
        <div className="container-content py-12 sm:py-16">
          <h2 id="contact-heading">Contact</h2>
          <p className="mt-4 text-ink-muted">
            Email{" "}
            <a href={`mailto:${company.email}`} className="link">
              {company.email}
            </a>{" "}
            or book a 30-minute call.
          </p>
          <p className="mt-6">
            <a href={company.booking} {...external} className="btn-primary">
              Book a 30-minute call
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

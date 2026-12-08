import { company, external } from "@/components/company";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-content pt-14 pb-12 sm:pt-20 sm:pb-16">
      <h1 id="hero-heading" className="max-w-[24ch]">
        AI, software engineering and cloud consulting
      </h1>
      <p className="mt-5 max-w-prose text-lg text-ink-muted">
        Nasken is an AI, software engineering and cloud consulting company based in Boston,
        working with clients worldwide. We help companies design, build and review AI and cloud
        systems that hold up in daily use, inside their own cloud accounts.
      </p>
      <p className="mt-8">
        <a href={company.booking} {...external} className="btn-primary">
          Book a 30-minute call
        </a>
      </p>
    </section>
  );
}

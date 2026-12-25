import Hero from "@/components/Hero";
import { company } from "@/components/company";
import { products } from "@/components/productsData";
import { questions } from "@/components/resourcesData";
import { services } from "@/components/servicesData";
import { founder, howWeWork, industries } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  ButtonLink,
  Container,
  CtaBand,
  Eyebrow,
  SectionHeader,
} from "@/components/ui";

export default function HomePage() {
  const homeProducts = products.filter((p) => p.showOnHome);

  return (
    <>
      <Hero />

      {/* What we've built */}
      <section id="our-work" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            eyebrow="Our work"
            title="What we've built so far"
            intro="scribecheck is open source, so you can read the code. Our FHIR toolkit is in development and open to pilot partners."
            link={{ href: "/products", label: "All products" }}
          />
          <div className="grid md:grid-cols-2 gap-5">
            {homeProducts.map((p) => {
              const action = p.actions.find((a) => a.primary) ?? p.actions[0];
              return (
                <div
                  key={p.slug}
                  className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
                >
                  <p className="text-[13px] font-semibold text-ink-500">
                    {[p.area, ...p.chips.map((c) => c.label)].join(" · ")}
                  </p>
                  <h3 className="text-[22px] font-bold text-ink">{p.name}</h3>
                  <p className="text-base text-ink-700 leading-relaxed">{p.homeDescription}</p>
                  {action && (
                    <div className="mt-auto">
                      <ArrowLink href={action.href}>{action.label}</ArrowLink>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section id="how-we-work" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="How we work"
            title="Assess, prepare data, build, adopt"
            intro="Every engagement starts by agreeing the outcome and how it will be measured."
            link={{ href: "/assessment", label: "About the two-week assessment" }}
          />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howWeWork.map((step) => (
              <li key={step.title} className="border-t-[3px] border-teal-500 pt-4 space-y-2">
                <p className="text-sm font-bold text-teal-700">{step.label}</p>
                <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                <p className="text-[15px] text-ink-500 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Services"
            title="Three services, each backed by work you can see"
            link={{ href: "/services", label: "All service details" }}
          />
          <div className="grid md:grid-cols-3 gap-5">
            {services.map((s) => (
              <div
                key={s.slug}
                className="flex flex-col gap-3.5 rounded-xl border border-ink-100 bg-white p-7"
              >
                <h3 className="text-[21px] font-bold text-ink">{s.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{s.summary}</p>
                <BulletList items={s.homePoints} />
                <div className="mt-auto pt-2 flex flex-col items-start">
                  {s.example?.href ? (
                    <ArrowLink href={s.example.href}>Example: {s.example.name}</ArrowLink>
                  ) : (
                    s.homeNote && (
                      <p className="text-sm font-semibold text-ink-500">{s.homeNote}</p>
                    )
                  )}
                  <ArrowLink href={`/services#${s.slug}`}>Service details</ArrowLink>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Who we work with */}
      <section id="who-we-work-with" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Who we work with"
            title="Providers, health tech companies and health insurers"
            link={{ href: "/industries", label: "Industry details" }}
          />
          <div className="grid md:grid-cols-3 gap-5">
            {industries.filter((i) => i.onHome !== false).map((i) => (
              <div
                key={i.slug}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 p-7"
              >
                <h3 className="text-xl font-bold text-ink">{i.title}</h3>
                <BulletList items={i.problems.slice(0, 3)} />
                <div className="mt-auto pt-2">
                  <p className="text-sm text-ink-700">
                    <strong>Typical first step:</strong> {i.firstStep}
                  </p>
                  <ArrowLink href={i.page.href}>{i.page.label}</ArrowLink>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-xl border border-teal-100 bg-teal-50 px-7 py-5">
            <p className="max-w-3xl text-base text-ink-700 leading-relaxed">
              <strong className="text-ink">Rural hospitals and clinics:</strong> pricing
              that fits small teams, free guides and tools, and work under state rural
              health programs.
            </p>
            <ArrowLink href="/industries#rural">Our commitment to rural healthcare</ArrowLink>
          </div>
        </Container>
      </section>

      {/* Common questions */}
      {questions.length > 0 && (
        <section id="questions" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              eyebrow="Common questions"
              title="Plain answers about AI in healthcare"
              link={{ href: "/resources", label: "All guides and questions" }}
            />
            <div className="grid gap-5 md:grid-cols-2">
              {questions.slice(0, 4).map((q) => (
                <div
                  key={q.href}
                  className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
                >
                  <h3 className="text-[19px] font-bold leading-snug text-ink">{q.title}</h3>
                  <p className="text-[15px] leading-relaxed text-ink-500">{q.summary}</p>
                  <div className="mt-auto">
                    <ArrowLink href={q.href}>
                      Read the answer<span className="sr-only">: {q.title}</span>
                    </ArrowLink>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Founder */}
      <section className="py-14">
        <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <div className="max-w-3xl space-y-2">
            <Eyebrow as="h2">{"Who you'll work with"}</Eyebrow>
            <p className="text-xl md:text-[22px] font-semibold text-ink leading-relaxed">
              Led by {founder.name}, with 13+ years of software engineering at
              Bosch, Oracle and Meta.
            </p>
          </div>
          <ButtonLink href="/about" variant="outline">
            About Nasken
          </ButtonLink>
        </Container>
      </section>

      <CtaBand
        title="Tell us the outcome you need."
        text="Book a 30-minute call, or send us a message. We reply within 1–2 business days."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

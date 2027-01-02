import { services } from "@/components/servicesData";
import { ArrowLink, Container, SectionHeader } from "@/components/ui";

// The services cards and rural strip shared by /boston and /new-england.
export default function ServicesSection({
  title,
  rural,
}: {
  title: string;
  // "lead" is the bold start of the strip under the cards.
  rural: { lead: string; text: string };
}) {
  return (
    <section className="bg-ink-50 py-16 md:py-20">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="Services"
          title={title}
          intro="Most work starts with a two-week, fixed-fee assessment that ends in a ranked findings report and a roadmap."
          link={{ href: "/services", label: "All service details" }}
        />
        <div className="grid md:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.slug}
              className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
            >
              <h3 className="text-xl font-bold text-ink">{s.title}</h3>
              <p className="text-base text-ink-700 leading-relaxed">{s.summary}</p>
              <p className="text-sm text-ink-700">
                <strong>Who it is for:</strong> {s.whoFor}
              </p>
              <div className="mt-auto">
                <ArrowLink href={"/services#" + s.slug}>{s.title}</ArrowLink>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-xl border border-teal-100 bg-teal-50 px-7 py-5">
          <p className="max-w-3xl text-base text-ink-700 leading-relaxed">
            <strong className="text-ink">{rural.lead}</strong> {rural.text}
          </p>
          <ArrowLink href="/government#rural-health">Our rural health work</ArrowLink>
        </div>
      </Container>
    </section>
  );
}

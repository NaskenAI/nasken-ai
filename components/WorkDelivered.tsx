import { projects } from "@/components/siteData";
import { Chip, Container, InfoItem, SectionHeader } from "@/components/ui";

// The projects on /services. A detail is shown once siteData.ts has it.
export default function WorkDelivered() {
  return (
    <section id="work-delivered" className="scroll-mt-24 bg-white py-16 md:py-20">
      <Container className="space-y-10">
        <SectionHeader
          title="Work we've delivered"
          intro="Three small projects. Each one is live and in daily use."
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <li
              key={p.title}
              className="flex flex-col items-start gap-4 rounded-xl border border-ink-100 bg-white p-7"
            >
              <div className="flex flex-wrap gap-2">
                <Chip>Small project</Chip>
                <Chip tone="accent">Live, in daily use</Chip>
              </div>
              <h3 className="text-xl font-bold text-ink">{p.title}</h3>
              {p.problem && <InfoItem label="The problem">{p.problem}</InfoItem>}
              {p.built && <InfoItem label="What we built">{p.built}</InfoItem>}
              {p.stack && <InfoItem label="Built with">{p.stack}</InfoItem>}
              {p.duration && <InfoItem label="How long it took">{p.duration}</InfoItem>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { agencyQuestions } from "@/components/siteData";
import { ArrowLink, Container, SectionHeader } from "@/components/ui";

// The same answers on /services and every /for page. Text is in siteData.ts.
export default function AgencyQuestions({ tint = false }: { tint?: boolean }) {
  return (
    <section className={`py-16 md:py-20 ${tint ? "bg-ink-50" : "bg-white"}`}>
      <Container className="space-y-8">
        <SectionHeader title="Questions agencies ask" />
        <dl className="grid gap-x-12 gap-y-7 md:grid-cols-2">
          {agencyQuestions.map((f) => (
            <div key={f.q} className="space-y-1.5">
              <dt className="text-lg font-bold text-ink">{f.q}</dt>
              <dd className="text-base leading-relaxed text-ink-700">{f.a}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-x-8">
          <ArrowLink href="/security">Security and data</ArrowLink>
          <ArrowLink href="/government">For government and prime contractors</ArrowLink>
        </div>
      </Container>
    </section>
  );
}

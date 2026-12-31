import { techStrip } from "@/components/siteData";
import { Container, Eyebrow } from "@/components/ui";

// A quiet strip under the hero, as plain text in one type style so no name
// reads as a vendor logo. Membership is claimed only under "Partner programs".
export default function TechStrip() {
  return (
    <section
      aria-label="Partner programs and platforms"
      className="border-t border-white/10 bg-ink-900"
    >
      <Container className="grid gap-8 py-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-white/10">
        {techStrip.map((g) => (
          <div key={g.label} className="space-y-4 lg:px-10 lg:first:pl-0 lg:last:pr-0">
            <Eyebrow onDark as="h2">
              {g.label}
            </Eyebrow>
            <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
              {g.items.map((item) => (
                <li key={item} className="text-lg font-bold tracking-tight text-ink-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  );
}

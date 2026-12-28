import { technologies } from "@/components/siteData";
import { Container, Eyebrow } from "@/components/ui";

// A quiet strip under the hero: the platforms and standards we build on,
// grouped by kind, as plain text in one type style so no name reads as a
// vendor logo. Membership notes come from siteData.ts.
export default function TechStrip() {
  return (
    <section aria-label={technologies.label} className="border-t border-white/10 bg-ink-900">
      <Container className="space-y-6 py-10">
        <Eyebrow onDark>{technologies.label}</Eyebrow>
        <div className="grid gap-8 xl:flex xl:items-start xl:gap-0 xl:divide-x xl:divide-white/10">
          {technologies.groups.map((g) => (
            <div key={g.label} className="space-y-3 xl:shrink-0 xl:px-10 xl:first:pl-0 xl:last:pr-0">
              <p className="text-[13px] font-semibold text-ink-400">{g.label}</p>
              <ul className="flex flex-wrap gap-x-7 gap-y-4 xl:flex-nowrap">
                {g.items.map((item) => (
                  <li key={item.name} className="space-y-1">
                    <p className="whitespace-nowrap text-xl font-bold tracking-tight text-ink-200 md:text-2xl">
                      {item.name}
                    </p>
                    {item.note && (
                      <p className="max-w-[10rem] text-[12px] leading-snug text-teal-300">
                        {item.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

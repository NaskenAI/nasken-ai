import { Building2, Landmark, MonitorSmartphone, ShieldCheck } from "lucide-react";
import IconTile from "@/components/IconTile";
import PageHeader from "@/components/PageHeader";
import { TextLink } from "@/components/guide";
import { pageMetadata } from "@/components/seo";
import { industries } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  ButtonLink,
  Container,
  CtaBand,
  SmallLabel,
} from "@/components/ui";

export const metadata = pageMetadata({
  title: "Who We Work With: Healthcare and Public Health — Nasken",
  description:
    "Healthcare providers, health tech companies, health insurers, and government and public health programs, including rural hospitals and clinics.",
  path: "/who-we-work-with",
});

// Icons follow the order of `industries` in siteData.ts.
const icons = [Building2, MonitorSmartphone, ShieldCheck, Landmark];

const services = [
  { href: "/services#ai-governance", label: "AI readiness and governance" },
  { href: "/services#document-automation", label: "Workflow and document automation" },
  { href: "/services#data-engineering", label: "Data engineering and integration" },
  { href: "/services#engagement", label: "Ways to work with us" },
];

export default function WhoWeWorkWithPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we work with"
        title="Focused on healthcare and public health"
        description="We work with healthcare providers, health tech companies, health insurers, and government and public health programs. Each has its own problems, data and rules. We also take on software and AI projects outside healthcare."
        links={industries.map((i) => ({ href: `#${i.slug}`, label: i.title }))}
      />

      <section className="py-16 md:py-20">
        <Container className="space-y-6">
          <ul className="grid gap-6 lg:grid-cols-2">
            {industries.map((i, n) => (
              <li
                key={i.slug}
                id={i.slug}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white"
              >
                <div className="flex items-start gap-5 bg-teal-50 p-7">
                  <IconTile icon={icons[n] ?? Building2} onTint />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                      {i.title}
                    </h2>
                    <p className="text-base leading-relaxed text-ink-700">{i.description}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-6 p-7">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-ink">Common problems</h3>
                    <BulletList items={i.problems} />
                  </div>
                  <dl className="grid gap-5 border-t border-ink-100 pt-5 sm:grid-cols-2">
                    <div className="space-y-1">
                      <dt className="text-[15px] font-bold text-ink">Typical first step</dt>
                      <dd className="text-base leading-relaxed text-ink-700">{i.firstStep}</dd>
                    </div>
                    <div className="space-y-1">
                      <dt className="text-[15px] font-bold text-ink">Related work</dt>
                      <dd className="text-base leading-relaxed text-ink-700">
                        {i.relatedWork.map((w) =>
                          w.href ? (
                            <TextLink key={w.text} href={w.href}>
                              {w.text}
                            </TextLink>
                          ) : (
                            w.text
                          ),
                        )}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-auto">
                    <ButtonLink href={i.page.href} variant="outline" size="sm">
                      {i.page.label}
                    </ButtonLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-2 rounded-2xl bg-ink-50 px-7 py-6">
            <SmallLabel>How we help all of them</SmallLabel>
            <ul className="flex flex-wrap gap-x-8">
              {services.map((s) => (
                <li key={s.href}>
                  <ArrowLink href={s.href}>{s.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand title="Tell us the outcome you need." />
    </>
  );
}

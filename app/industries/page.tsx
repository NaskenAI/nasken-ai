import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { TextLink } from "@/components/guide";
import { industries } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  CtaBand,
  InfoItem,
  SmallLabel,
  SplitSection,
} from "@/components/ui";

const description =
  "Healthcare is our focus: providers, health tech companies and health insurers, with a particular commitment to rural hospitals and clinics.";

export const metadata: Metadata = {
  title: "Healthcare AI for Providers, Health Tech, Insurers — Nasken",
  description,
  alternates: { canonical: "https://www.nasken.ai/industries" },
  openGraph: {
    title: "Healthcare AI for Providers, Health Tech, Insurers — Nasken",
    description,
    url: "https://www.nasken.ai/industries",
    siteName: "Nasken",
    images: [shareImage],
    type: "website",
  },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Focused on healthcare and public health"
        description="We also take on software and AI projects outside healthcare. We work with healthcare providers, health tech companies and health insurers, with a particular commitment to rural hospitals and clinics. Each has its own problems, data and rules."
        links={industries.map((i) => ({ href: `#${i.slug}`, label: i.title }))}
      />

      {industries.map((i, n) => (
        <SplitSection
          key={i.slug}
          id={i.slug}
          tint={n % 2 === 1}
          aside={
            <>
              <div className="space-y-1">
                <SmallLabel>How we help</SmallLabel>
                <ul>
                  {i.help.map((h) => (
                    <li key={h.label}>
                      <ArrowLink href={h.href}>{h.label}</ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
              <InfoItem label="Related work">
                {i.relatedWork.map((w) =>
                  w.href ? (
                    <TextLink key={w.text} href={w.href}>
                      {w.text}
                    </TextLink>
                  ) : (
                    w.text
                  ),
                )}
              </InfoItem>
              <InfoItem label="Typical first step">{i.firstStep}</InfoItem>
            </>
          }
        >
          <h2 className="font-display text-3xl md:text-[34px] font-extrabold tracking-tight text-ink">
            {i.title}
          </h2>
          <p className="text-lg text-ink-700 leading-relaxed">{i.description}</p>
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold tracking-[0.06em] text-ink">COMMON PROBLEMS</h3>
            <BulletList items={i.problems} />
          </div>
          <ArrowLink href={i.page.href}>{i.page.label}</ArrowLink>
          {i.commitments && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold tracking-[0.06em] text-ink">OUR COMMITMENT</h3>
              <BulletList items={i.commitments} />
              <ArrowLink href="/rural-health">More on our commitment</ArrowLink>
            </div>
          )}
        </SplitSection>
      ))}

      <CtaBand
        title="Tell us the outcome you need."
      />
    </>
  );
}

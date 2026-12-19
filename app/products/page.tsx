import type { Metadata } from "next";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { products } from "@/components/productsData";
import {
  ArrowLink,
  BulletList,
  ButtonLink,
  Chip,
  CtaBand,
  InfoItem,
  SplitSection,
} from "@/components/ui";

const description =
  "Healthcare tools Nasken builds alongside its client work: scribecheck, a FHIR interoperability toolkit and ThoughtLog.";

export const metadata: Metadata = {
  title: "Healthcare AI Tools: scribecheck, FHIR Toolkit — Nasken AI",
  description,
  alternates: { canonical: "https://www.nasken.ai/products" },
  openGraph: {
    title: "Healthcare AI Tools: scribecheck, FHIR Toolkit — Nasken AI",
    description,
    url: "https://www.nasken.ai/products",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Products"
        description="Healthcare tools we build alongside our client work. Each one shows where it stands today."
        links={products.map((p) => ({ href: `#${p.slug}`, label: p.name }))}
      />

      {products.map((p, i) => (
        <SplitSection
          key={p.slug}
          id={p.slug}
          tint={i % 2 === 1}
          aside={
            <>
              <InfoItem label="Who it's for">{p.whoFor}</InfoItem>
              <InfoItem label="Status">{p.status}</InfoItem>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {p.actions.map((a) =>
                  a.primary ? (
                    <ButtonLink key={a.label} href={a.href} size="sm">
                      {a.label}
                    </ButtonLink>
                  ) : (
                    <ArrowLink key={a.label} href={a.href}>
                      {a.label}
                    </ArrowLink>
                  ),
                )}
              </div>
            </>
          }
        >
          <div className="flex flex-wrap gap-2">
            {p.chips.map((c) => (
              <Chip key={c.label} tone={c.tone}>
                {c.label}
              </Chip>
            ))}
          </div>
          <h2 className="font-display text-3xl md:text-[34px] font-extrabold tracking-tight text-ink">
            {p.name}
          </h2>
          <p className="text-lg text-ink-700 leading-relaxed">{p.tagline}</p>
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-ink">
              {p.featuresLabel}
            </h3>
            <BulletList items={p.features} />
          </div>
        </SplitSection>
      ))}

      <CtaBand
        title="Interested in a pilot?"
        text="Tell us about your organization and your data, and we'll tell you whether one of these fits."
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

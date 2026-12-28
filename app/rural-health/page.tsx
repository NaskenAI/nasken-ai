import type { Metadata } from "next";
import { Fragment } from "react";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { company } from "@/components/company";
import { GuideTable, TextLink } from "@/components/guide";
import { guides, questions } from "@/components/resourcesData";
import { ruralCommitments, ruralHealth } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  Chip,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
} from "@/components/ui";

const { title, description } = ruralHealth.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.nasken.ai/rural-health" },
  openGraph: {
    title,
    description,
    url: "https://www.nasken.ai/rural-health",
    siteName: "Nasken AI",
    images: [shareImage],
    type: "website",
  },
};

function Sources({
  items,
  checked,
}: {
  items: { label: string; href: string }[];
  checked: string;
}) {
  return (
    <p className="text-sm text-ink-500 leading-relaxed">
      Sources:{" "}
      {items.map((s, i) => (
        <Fragment key={s.href}>
          {i > 0 && "; "}
          <TextLink href={s.href}>{s.label}</TextLink>
        </Fragment>
      ))}
      . {checked}
    </p>
  );
}

export default function RuralHealthPage() {
  const resources = [...guides, ...questions];
  const ruralGuides = ruralHealth.guides.hrefs.flatMap(
    (href) => resources.find((r) => r.href === href) ?? [],
  );

  const { head, rows, source } = ruralHealth.programFit;

  return (
    <>
      <PageHeader
        eyebrow={ruralHealth.eyebrow}
        title={ruralHealth.title}
        description={ruralHealth.intro}
        links={ruralHealth.jumpLinks}
      />

      {/* What we're working on */}
      <section id="work" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.work.title} />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralHealth.work.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <div className="flex flex-wrap gap-2">
                  {item.statuses.map((status) => (
                    <Chip key={status}>{status}</Chip>
                  ))}
                </div>
                <h3 className="text-[21px] font-bold text-ink">{item.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{item.text}</p>
                {item.links && (
                  <div className="mt-auto flex flex-col items-start">
                    {item.links.map((l) => (
                      <ArrowLink key={l.href} href={l.href}>
                        {l.label}
                      </ArrowLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Who we work with */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader title={ruralHealth.audience.title} />
          <ul className="flex flex-wrap gap-2.5">
            {ruralHealth.audience.items.map((a) => (
              <li
                key={a}
                className="rounded-3xl border border-ink-200 bg-white px-4 py-2.5 text-[15px] font-semibold text-ink"
              >
                {a}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How we can help */}
      <section id="help" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.help.title} />
          <div className="grid md:grid-cols-2 gap-5">
            {ruralHealth.help.items.map((h) => (
              <div
                key={h.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <h3 className="text-[21px] font-bold text-ink">{h.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{h.text}</p>
                <div className="mt-auto">
                  <ArrowLink href={h.link.href}>{h.link.label}</ArrowLink>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How our work fits the program: a table, or one card per row on phones */}
      <section className="bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            title={ruralHealth.programFit.title}
            intro={ruralHealth.programFit.intro}
          />
          <div className="hidden md:block rounded-xl bg-white text-ink-700 leading-relaxed">
            <GuideTable head={head} rows={rows.map((r) => [r.work, r.use, r.states])} />
          </div>
          <div className="md:hidden space-y-4">
            {rows.map((r) => (
              <div
                key={r.work}
                className="space-y-4 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-[19px] font-bold text-ink">{r.work}</h3>
                {[r.use, r.states].map((text, i) => (
                  <div key={text} className="space-y-1">
                    <SmallLabel>{head[i + 1]}</SmallLabel>
                    <p className="text-[15px] text-ink-700 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="max-w-3xl text-sm text-ink-500 leading-relaxed">
            {ruralHealth.programFit.note} Source:{" "}
            <TextLink href={source.href}>{source.label}</TextLink>
          </p>
        </Container>
      </section>

      {/* Our commitment */}
      <section className="py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.commitmentTitle} />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralCommitments.map((c) => (
              <div
                key={c.title}
                className="flex flex-col gap-2 rounded-xl border border-ink-100 bg-white p-6"
              >
                <h3 className="text-[19px] font-bold text-ink">{c.title}</h3>
                <p className="text-[15px] text-ink-500 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Free guides */}
      {ruralGuides.length > 0 && (
        <section className="bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader title={ruralHealth.guides.title} />
            <ul className="grid md:grid-cols-2 gap-x-10 border-t border-ink-200">
              {ruralGuides.map((g) => (
                <li key={g.href} className="border-b border-ink-200 py-3">
                  <ArrowLink href={g.href}>{g.title}</ArrowLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* The program at a glance */}
      <section id="program" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader title={ruralHealth.glance.title} />
          <div className="max-w-3xl space-y-5">
            {ruralHealth.glance.groups.map((g) => (
              <div key={g.title} className="space-y-2.5">
                <h3 className="text-[19px] font-bold text-ink">{g.title}</h3>
                <BulletList items={g.points} />
              </div>
            ))}
            <p className="text-base text-ink-700 leading-relaxed">{ruralHealth.glance.text}</p>
            <div>
              <h3 className="text-[19px] font-bold text-ink">{ruralHealth.glance.statePlans.title}</h3>
              <ul>
                {ruralHealth.glance.statePlans.links.map((l) => (
                  <li key={l.href}>
                    <ArrowLink href={l.href}>{l.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
            <Sources items={ruralHealth.glance.sources} checked={ruralHealth.glance.checked} />
          </div>
        </Container>
      </section>

      {/* Other federal funding */}
      <section id="funding" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title={ruralHealth.funding.title} intro={ruralHealth.funding.intro} />
          <div className="grid md:grid-cols-2 gap-5">
            {ruralHealth.funding.items.map((f) => (
              <div
                key={f.title}
                className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7"
              >
                <h3 className="text-[21px] font-bold text-ink">{f.title}</h3>
                <p className="text-base text-ink-700 leading-relaxed">{f.text}</p>
                <div className="mt-auto flex flex-col items-start">
                  {f.links.map((l) => (
                    <ArrowLink key={l.href} href={l.href}>
                      {l.label}
                    </ArrowLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-base text-ink-700 leading-relaxed">{ruralHealth.funding.text}</p>
            <p className="text-sm text-ink-500">{ruralHealth.funding.checked}</p>
          </div>
        </Container>
      </section>

      {/* Medicare rules for remote patient monitoring */}
      <section className="py-16 md:py-20">
        <Container className="space-y-6">
          <SectionHeader
            title={ruralHealth.monitoringRules.title}
            intro={ruralHealth.monitoringRules.intro}
          />
          <div className="max-w-3xl space-y-5">
            <BulletList items={ruralHealth.monitoringRules.points} />
            <p className="text-sm text-ink-500 leading-relaxed">{ruralHealth.monitoringRules.note}</p>
            <Sources
              items={ruralHealth.monitoringRules.sources}
              checked={ruralHealth.monitoringRules.checked}
            />
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section id="questions" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title={ruralHealth.questions.title} />
          <dl className="grid md:grid-cols-2 gap-x-12 gap-y-7">
            {ruralHealth.questions.items.map((f) => (
              <div key={f.q} className="space-y-1.5">
                <dt className="text-lg font-bold text-ink">{f.q}</dt>
                <dd className="text-[15px] text-ink-500 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand
        title={ruralHealth.cta.title}
        text={ruralHealth.cta.text}
        primary={{ href: company.booking, label: "Book a 30-minute call" }}
        secondary={{ href: "/contact", label: "Send a message" }}
      />
    </>
  );
}

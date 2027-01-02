import type { Metadata } from "next";
import {
  ArrowLeftRight,
  BookOpen,
  Building2,
  FileCheck2,
  HeartHandshake,
  Hospital,
  Landmark,
  Map as MapIcon,
  ShieldCheck,
  Stethoscope,
  Video,
  Wallet,
  Wifi,
} from "lucide-react";
import IconTile from "@/components/IconTile";
import { RuralScene } from "@/components/PageArt";
import ProjectCard from "@/components/ProjectCard";
import { Cover } from "@/components/ResourceCover";
import { resourceSlug } from "@/components/resourceTopics";
import { shareImage } from "@/components/seo";
import PageHeader from "@/components/PageHeader";
import { GuideTable, Sources, TextLink } from "@/components/guide";
import { articles, ruralCommitments, ruralHealth } from "@/components/siteData";
import {
  ArrowLink,
  BulletList,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
  SmartLink,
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
    siteName: "Nasken",
    images: [shareImage],
    type: "website",
  },
};

// Icons follow the order of the lists in siteData.ts.
const audienceIcons = [Hospital, Building2, Stethoscope, HeartHandshake, Landmark];
const helpIcons = [ArrowLeftRight, FileCheck2, ShieldCheck, MapIcon];
const commitmentIcons = [Wallet, BookOpen, Landmark];
const fundingIcons = [Wifi, Video];

// The picture for each tool, by its title in siteData.ts.
const workCovers: Record<string, string> = {
  "Remote patient monitoring": "remote-patient-monitoring",
  scribecheck: "scribecheck",
  Interoperability: "interoperability",
};

// Key facts beside the program summary. They repeat the text in
// ruralHealth.glance, so change both together.
const programFacts = [
  { big: "$50 billion", text: "over five federal fiscal years, 2026 to 2030" },
  { big: "$100 million", text: "a year, at least, for every state" },
  { big: "5% cap", text: "of a state's award, for replacing a certified EHR" },
  { big: "Sept 30, 2027", text: "deadline to spend first-year funds" },
];

// Dates from ruralHealth.monitoringRules, so change both together.
const monitoringDates = [
  {
    date: "January 1, 2027",
    text: "New monitoring starts with a separately billable visit",
  },
  { date: "December 31, 2028", text: "Last day outside monitoring vendors are allowed" },
  {
    date: "January 1, 2029",
    text: "Monitoring must be done by clinical staff the practice employs",
  },
];

export default function RuralHealthPage() {
  const ruralGuides = ruralHealth.guides.hrefs.flatMap(
    (href) => articles.find((r) => r.href === href) ?? [],
  );

  const { head, rows, source } = ruralHealth.programFit;

  return (
    <>
      <PageHeader
        eyebrow={ruralHealth.eyebrow}
        title={ruralHealth.title}
        description={ruralHealth.intro}
        links={ruralHealth.jumpLinks}
        art={<RuralScene />}
      />

      {/* What we're working on */}
      <section id="work" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeader title={ruralHealth.work.title} />
          <div className="grid md:grid-cols-3 gap-5">
            {ruralHealth.work.items.map((item) => (
              <ProjectCard
                key={item.title}
                slug={workCovers[item.title] ?? ""}
                title={item.title}
                text={item.text}
                statuses={item.statuses}
                links={item.links}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Who we work with */}
      <section className="bg-teal-800 py-14 text-white md:py-16">
        <Container className="space-y-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            {ruralHealth.audience.title}
          </h2>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {ruralHealth.audience.items.map((a, i) => (
              <li key={a} className="flex items-center gap-4 lg:flex-col lg:items-start">
                <IconTile icon={audienceIcons[i] ?? Hospital} onDark />
                <span className="text-[17px] font-semibold leading-snug">{a}</span>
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
            {ruralHealth.help.items.map((h, i) => (
              <div
                key={h.title}
                className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-7"
              >
                <IconTile icon={helpIcons[i] ?? MapIcon} />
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
            {ruralCommitments.map((c, i) => {
              const Icon = commitmentIcons[i] ?? BookOpen;
              return (
                <div key={c.title} className="flex flex-col gap-3 rounded-2xl bg-teal-50 p-7">
                  <Icon size={30} aria-hidden="true" className="text-teal-600" />
                  <h3 className="text-xl font-bold text-ink">{c.title}</h3>
                  <p className="text-base text-ink-700 leading-relaxed">{c.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Free guides */}
      {ruralGuides.length > 0 && (
        <section className="bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader title={ruralHealth.guides.title} />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ruralGuides.map((g) => (
                <li
                  key={g.href}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-shadow focus-within:shadow-lg hover:shadow-lg"
                >
                  <Cover slug={resourceSlug(g.href)} />
                  <h3 className="p-5 text-[17px] font-bold leading-snug text-ink">
                    <SmartLink
                      href={g.href}
                      className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:text-teal-700"
                    >
                      {g.title}
                    </SmartLink>
                  </h3>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* The program at a glance */}
      <section id="program" className="scroll-mt-24 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title={ruralHealth.glance.title} />
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_21rem] lg:gap-16">
            <div className="max-w-3xl space-y-5">
              {ruralHealth.glance.groups.map((g) => (
                <div key={g.title} className="space-y-2.5">
                  <h3 className="text-[19px] font-bold text-ink">{g.title}</h3>
                  <BulletList items={g.points} />
                </div>
              ))}
              <p className="text-base text-ink-700 leading-relaxed">
                {ruralHealth.glance.text}
              </p>
              <div>
                <h3 className="text-[19px] font-bold text-ink">
                  {ruralHealth.glance.statePlans.title}
                </h3>
                <ul>
                  {ruralHealth.glance.statePlans.links.map((l) => (
                    <li key={l.href}>
                      <ArrowLink href={l.href}>{l.label}</ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
              <Sources
                items={ruralHealth.glance.sources}
                checked={ruralHealth.glance.checked}
              />
            </div>
            <ul
              aria-label="Key facts"
              className="order-first grid gap-6 rounded-2xl bg-teal-50 p-7 sm:grid-cols-2 lg:order-none lg:grid-cols-1"
            >
              {programFacts.map((f) => (
                <li key={f.big}>
                  <p className="font-display text-3xl font-extrabold tracking-tight text-teal-700">
                    {f.big}
                  </p>
                  <p className="text-base leading-snug text-ink-700">{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Other federal funding */}
      <section id="funding" className="scroll-mt-24 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title={ruralHealth.funding.title} intro={ruralHealth.funding.intro} />
          <div className="grid md:grid-cols-2 gap-5">
            {ruralHealth.funding.items.map((f, i) => (
              <div
                key={f.title}
                className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-7"
              >
                <IconTile icon={fundingIcons[i] ?? Landmark} />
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
            <p className="text-base text-ink-700 leading-relaxed">
              {ruralHealth.funding.text}
            </p>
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
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_21rem] lg:gap-16">
            <div className="max-w-3xl space-y-5">
              <BulletList items={ruralHealth.monitoringRules.points} />
              <p className="text-sm text-ink-500 leading-relaxed">
                {ruralHealth.monitoringRules.note}
              </p>
              <Sources
                items={ruralHealth.monitoringRules.sources}
                checked={ruralHealth.monitoringRules.checked}
              />
            </div>
            <ol
              aria-label="Dates to know"
              className="order-first rounded-2xl bg-teal-50 p-7 lg:order-none"
            >
              {monitoringDates.map((m, i) => (
                <li key={m.date} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < monitoringDates.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[7px] top-6 w-0.5 bg-teal-200"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-4 w-4 shrink-0 rounded-full bg-teal-500"
                  />
                  <div>
                    <p className="text-lg font-bold text-ink">{m.date}</p>
                    <p className="text-base leading-snug text-ink-700">{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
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
          <ArrowLink href="/security">Security and data</ArrowLink>
        </Container>
      </section>

      <CtaBand title={ruralHealth.cta.title} text={ruralHealth.cta.text} />
    </>
  );
}

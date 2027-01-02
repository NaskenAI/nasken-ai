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
  Wallet,
} from "lucide-react";
import Accordion from "@/components/Accordion";
import IconTile from "@/components/IconTile";
import { RuralScene } from "@/components/PageArt";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { Cover } from "@/components/ResourceCover";
import { company } from "@/components/company";
import { GuideTable, Sources, TextLink } from "@/components/guide";
import { resourceSlug } from "@/components/resourceTopics";
import { pageMetadata } from "@/components/seo";
import {
  articles,
  competencies,
  founder,
  partnerPrograms,
  ruralCommitments,
  ruralHealth,
} from "@/components/siteData";
import {
  ArrowLink,
  bookingLabel,
  BulletList,
  ButtonLink,
  Container,
  CtaBand,
  SectionHeader,
  SmallLabel,
  SmartLink,
} from "@/components/ui";

// Government, public health and rural health on one page. /rural-health
// redirects to the #rural-health section: see next.config.js.
export const metadata = pageMetadata({
  title: "Government, Public Health and Rural Health — Nasken",
  description:
    "AI and data engineering for government agencies, rural hospitals and clinics, and prime contractors, with rural health funding rules explained.",
  path: "/government",
});

// Icons follow the order of the lists in siteData.ts.
const audienceIcons = [Hospital, Building2, Stethoscope, HeartHandshake, Landmark];
const helpIcons = [ArrowLeftRight, FileCheck2, ShieldCheck, MapIcon];
const commitmentIcons = [Wallet, BookOpen, Landmark];

// The picture for each tool, by its title in siteData.ts.
const workCovers: Record<string, string> = {
  "Remote patient monitoring": "remote-patient-monitoring",
  scribecheck: "scribecheck",
  Interoperability: "interoperability",
};

// Key facts above the program details. They repeat the text in
// ruralHealth.glance, so change both together.
const programFacts = [
  { big: "$50 billion", text: "over five federal fiscal years, 2026 to 2030" },
  { big: "$100 million", text: "a year, at least, for every state" },
  { big: "5% cap", text: "of a state's award, for replacing a certified EHR" },
  { big: "Sept 30, 2027", text: "deadline to spend first-year funds" },
];

const {
  work,
  audience,
  help,
  programFit,
  glance,
  funding,
  monitoringRules,
  questions,
  guides,
} = ruralHealth;

export default function GovernmentPage() {
  const ruralGuides = guides.hrefs.flatMap(
    (href) => articles.find((r) => r.href === href) ?? [],
  );

  return (
    <>
      <PageHeader
        eyebrow="Government and public health"
        title="For government, public health and rural care"
        description={`${company.legalName} does AI and data engineering for healthcare and public health. ${company.serviceArea}, as a prime contractor, subcontractor or teaming partner.`}
        links={[
          { href: "#what-we-do", label: "What we do" },
          { href: "#rural-health", label: "Rural health" },
          { href: "#program", label: "Funding and rules" },
          { href: "#questions", label: "Questions" },
        ]}
      />

      <section id="what-we-do" className="scroll-mt-24 py-16 md:py-20">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-7">
            <SectionHeader title="What we do" />
            <BulletList items={competencies} />
            <ArrowLink href="/services">Service details</ArrowLink>
          </div>
          <aside className="space-y-4 rounded-2xl bg-teal-50 p-7 lg:col-span-5">
            <SmallLabel>Contact</SmallLabel>
            <p className="text-lg font-bold text-ink">
              {founder.name}, {founder.role}
            </p>
            <p className="text-base text-ink-700">
              <a
                href={`mailto:${company.contractEmail}`}
                className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
              >
                {company.contractEmail}
              </a>
              {company.phone && <span className="block">{company.phone}</span>}
            </p>
            <ButtonLink href={company.booking}>{bookingLabel}</ButtonLink>
            <div className="border-t border-teal-100 pt-2">
              <ArrowLink href="/government/capability-statement">
                One-page capability statement
              </ArrowLink>
            </div>
          </aside>
        </Container>
      </section>

      {/* Who this page is for */}
      <section className="bg-teal-800 py-14 text-white md:py-16">
        <Container className="space-y-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            {audience.title}
          </h2>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {audience.items.map((a, i) => (
              <li key={a} className="flex items-center gap-4 lg:flex-col lg:items-start">
                <IconTile icon={audienceIcons[i] ?? Hospital} onDark />
                <span className="text-[17px] font-semibold leading-snug">{a}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Rural health */}
      <section id="rural-health" className="scroll-mt-20 py-16 md:py-20">
        <Container className="space-y-14">
          <div className="items-center gap-12 lg:grid lg:grid-cols-[1fr_27rem]">
            <SectionHeader
              eyebrow="Rural health"
              title={ruralHealth.title}
              intro={ruralHealth.intro}
            />
            <div className="mt-8 lg:mt-0">
              <RuralScene />
            </div>
          </div>

          <div id="work" className="scroll-mt-24 space-y-6">
            <h3 className="text-2xl font-extrabold tracking-tight text-ink">{work.title}</h3>
            <div className="grid gap-5 md:grid-cols-3">
              {work.items.map((item) => (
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
          </div>

          <div id="help" className="scroll-mt-24 space-y-6">
            <h3 className="text-2xl font-extrabold tracking-tight text-ink">{help.title}</h3>
            <div className="grid gap-5 md:grid-cols-2">
              {help.items.map((h, i) => (
                <div
                  key={h.title}
                  className="flex items-start gap-5 rounded-2xl border border-ink-200 bg-white p-6"
                >
                  <IconTile icon={helpIcons[i] ?? MapIcon} />
                  <div className="space-y-1.5">
                    <h4 className="text-xl font-bold text-ink">{h.title}</h4>
                    <p className="text-base leading-relaxed text-ink-700">{h.text}</p>
                    <ArrowLink href={h.link.href}>{h.link.label}</ArrowLink>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-extrabold tracking-tight text-ink">
              {ruralHealth.commitmentTitle}
            </h3>
            <div className="grid gap-5 md:grid-cols-3">
              {ruralCommitments.map((c, i) => {
                const Icon = commitmentIcons[i] ?? BookOpen;
                return (
                  <div
                    key={c.title}
                    className="flex flex-col gap-3 rounded-2xl bg-teal-50 p-7"
                  >
                    <Icon size={30} aria-hidden="true" className="text-teal-600" />
                    <h4 className="text-xl font-bold text-ink">{c.title}</h4>
                    <p className="text-base leading-relaxed text-ink-700">{c.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Funding and rules */}
      <section id="program" className="scroll-mt-20 bg-ink-50 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader
            title="Funding and rules for rural technology"
            intro="What the programs pay for, the deadlines, and the Medicare rules for remote monitoring. Open a row for details and sources."
          />
          <ul
            aria-label="Key facts about the program"
            className="grid gap-x-8 gap-y-6 rounded-2xl bg-white p-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {programFacts.map((f) => (
              <li key={f.big}>
                <p className="font-display text-[28px] font-extrabold tracking-tight text-teal-700">
                  {f.big}
                </p>
                <p className="text-base leading-snug text-ink-700">{f.text}</p>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <Accordion title={glance.title}>
              {glance.groups.map((g) => (
                <div key={g.title} className="max-w-3xl space-y-2">
                  <h4 className="text-lg font-bold text-ink">{g.title}</h4>
                  <BulletList items={g.points} />
                </div>
              ))}
              <p className="max-w-3xl">{glance.text}</p>
              <div>
                <h4 className="text-lg font-bold text-ink">{glance.statePlans.title}</h4>
                <ul>
                  {glance.statePlans.links.map((l) => (
                    <li key={l.href}>
                      <ArrowLink href={l.href}>{l.label}</ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
              <Sources items={glance.sources} checked={glance.checked} />
            </Accordion>

            <Accordion title={programFit.title}>
              <p className="max-w-3xl">{programFit.intro}</p>
              <div className="hidden md:block">
                <GuideTable
                  head={programFit.head}
                  rows={programFit.rows.map((r) => [r.work, r.use, r.states])}
                />
              </div>
              <div className="space-y-5 md:hidden">
                {programFit.rows.map((r) => (
                  <div key={r.work} className="space-y-3 border-t border-ink-100 pt-4">
                    <h4 className="text-lg font-bold text-ink">{r.work}</h4>
                    {[r.use, r.states].map((text, i) => (
                      <div key={text} className="space-y-1">
                        <SmallLabel>{programFit.head[i + 1]}</SmallLabel>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <p className="max-w-3xl text-sm text-ink-500">
                {programFit.note} Source:{" "}
                <TextLink href={programFit.source.href}>{programFit.source.label}</TextLink>
              </p>
            </Accordion>

            <Accordion id="funding" title={funding.title}>
              <p className="max-w-3xl">{funding.intro}</p>
              {funding.items.map((f) => (
                <div key={f.title} className="max-w-3xl space-y-1.5">
                  <h4 className="text-lg font-bold text-ink">{f.title}</h4>
                  <p>{f.text}</p>
                  <div className="flex flex-col items-start">
                    {f.links.map((l) => (
                      <ArrowLink key={l.href} href={l.href}>
                        {l.label}
                      </ArrowLink>
                    ))}
                  </div>
                </div>
              ))}
              <p>{funding.text}</p>
              <p className="text-sm text-ink-500">{funding.checked}</p>
            </Accordion>

            <Accordion title={monitoringRules.title}>
              <div className="max-w-3xl space-y-5">
                <p>{monitoringRules.intro}</p>
                <BulletList items={monitoringRules.points} />
                <p className="text-sm text-ink-500">{monitoringRules.note}</p>
                <Sources items={monitoringRules.sources} checked={monitoringRules.checked} />
              </div>
            </Accordion>
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section id="questions" className="scroll-mt-20 py-16 md:py-20">
        <Container className="space-y-8">
          <SectionHeader title={questions.title} />
          <div className="grid items-start gap-3 lg:grid-cols-2">
            {questions.items.map((f) => (
              <Accordion key={f.q} title={f.q}>
                <p>{f.a}</p>
              </Accordion>
            ))}
          </div>
        </Container>
      </section>

      {/* Free guides */}
      {ruralGuides.length > 0 && (
        <section className="bg-ink-50 py-16 md:py-20">
          <Container className="space-y-8">
            <SectionHeader
              title={guides.title}
              link={{ href: "/resources", label: "All guides and templates" }}
            />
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

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <SectionHeader title="Partner programs" />
            <p className="text-base leading-relaxed text-ink-700">Nasken is a member of:</p>
            <BulletList items={partnerPrograms} />
          </div>
          <div className="space-y-5">
            <SectionHeader title="Security and accessibility" />
            <p className="text-base leading-relaxed text-ink-700">
              How we handle client data, and the accessibility standard we build to.
            </p>
            <div className="flex flex-col items-start">
              <ArrowLink href="/security">Security and data</ArrowLink>
              <ArrowLink href="/accessibility">Accessibility</ArrowLink>
              <ArrowLink href="/ai-use">How we use AI</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Tell us about your program, hospital or clinic."
        text="Pick a time that suits you, or email us. We reply within 1–2 business days."
      />
    </>
  );
}

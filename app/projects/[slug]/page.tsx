import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import CopyCode from "@/components/CopyCode";
import { ProjectJsonLd } from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import ProjectTextCard, { StatusLabels } from "@/components/ProjectTextCard";
import ProjectExample from "@/components/ProjectExample";
import { company } from "@/components/company";
import MetricsDemo from "@/components/demos/MetricsDemo";
import PolicyDemo from "@/components/demos/PolicyDemo";
import ScorecardDemo from "@/components/demos/ScorecardDemo";
import { GuideTable, TextLink } from "@/components/guide";
import { buildProjects, projectPath, type Source } from "@/components/projectsData";
import { pageMetadata } from "@/components/seo";
import {
  ArrowLink,
  BulletList,
  ButtonLink,
  Container,
  CtaBand,
  SectionHeader,
} from "@/components/ui";

// One page per published project in projectsData.ts; any other address is a 404.
export const dynamicParams = false;

type Props = { params: { slug: string } };

const find = (slug: string) => buildProjects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return buildProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = find(params.slug);
  if (!p) return {};
  return pageMetadata({
    title: p.metaTitle,
    description: p.metaDescription,
    path: projectPath(p.slug),
  });
}

const demos = { policy: PolicyDemo, scorecard: ScorecardDemo, metrics: MetricsDemo };

function SourceLinks({ items }: { items?: Source[] }) {
  if (!items?.length) return null;
  return (
    <p className="text-sm leading-relaxed text-ink-500">
      {items.length > 1 ? "Sources: " : "Source: "}
      {items.map((s, i) => (
        <span key={s.href}>
          {i > 0 && "; "}
          <TextLink href={s.href}>{s.label}</TextLink>
        </span>
      ))}
    </p>
  );
}

const h2 =
  "font-display text-3xl font-extrabold tracking-tight text-ink md:text-[34px] text-balance";

export default function ProjectPage({ params }: Props) {
  const p = find(params.slug);
  if (!p) notFound();

  const Demo = p.demo && demos[p.demo.id];
  const related = p.related.flatMap((slug) => find(slug) ?? []);

  // Sections in order. Backgrounds alternate between white and light grey.
  const sections: { id: string; body: ReactNode }[] = [
    {
      id: "problem",
      body: (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-2xl space-y-4">
            <h2 className={h2}>The problem</h2>
            <p className="text-lg leading-relaxed text-ink-700">{p.problem.text}</p>
            <SourceLinks items={p.problem.sources} />
          </div>
          <ProjectExample slug={p.slug} />
        </div>
      ),
    },
    ...(Demo && p.demo
      ? [
          {
            id: "try",
            body: (
              <div className="space-y-8">
                <div className="max-w-2xl space-y-3">
                  <h2 className={h2}>{p.demo.title}</h2>
                  {p.demo.id === "policy" && (
                    <>
                      <p className="text-lg leading-relaxed text-ink-700">
                        This shows how we turn policy text into exact rules. Don&apos;t use it for
                        real coverage decisions.
                      </p>
                      <SourceLinks items={p.tables[0].sources} />
                    </>
                  )}
                </div>
                <Demo />
              </div>
            ),
          },
        ]
      : []),
    {
      id: "what",
      body: (
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {p.does.map((d) => (
            <div key={d.title} className="max-w-2xl space-y-4">
              <h2 className={h2}>{d.title}</h2>
              <BulletList items={d.items} />
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "how",
      body: (
        <div className="space-y-8">
          <h2 className={h2}>How it works</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.how.map((step, i) => (
              <li key={step} className="space-y-2 border-t-[3px] border-teal-500 pt-4">
                <p aria-hidden="true" className="text-xl font-bold text-teal-700">
                  {i + 1}
                </p>
                <p className="text-base leading-relaxed text-ink-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: "details",
      body: (
        <div className="max-w-5xl space-y-12">
          {p.tables.map((t) => (
            <div key={t.title} className="space-y-4">
              <h2 className={h2}>{t.title}</h2>
              {t.intro && (
                <p className="max-w-2xl text-lg leading-relaxed text-ink-700">{t.intro}</p>
              )}
              <div className="rounded-xl bg-white leading-relaxed text-ink-700">
                <GuideTable head={t.head} rows={t.rows} label={t.title} />
              </div>
              <SourceLinks items={t.sources} />
            </div>
          ))}
          {p.commands && (
            <div className="max-w-2xl space-y-4">
              <h2 className={h2}>{p.commands.title}</h2>
              <p className="text-lg leading-relaxed text-ink-700">{p.commands.intro}</p>
              <CopyCode code={p.commands.code} label={p.commands.title} />
            </div>
          )}
        </div>
      ),
    },
    {
      id: "limits",
      body: (
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-2xl space-y-4">
            <h2 className={h2}>What it won&apos;t do</h2>
            <BulletList items={p.wont} />
          </div>
          <div className="max-w-xl space-y-4">
            <h2 className={h2}>How we&apos;ll know it works</h2>
            <p className="text-base leading-relaxed text-ink-700">{p.proof}</p>
          </div>
        </div>
      ),
    },
    {
      id: "status",
      body: (
        <div className="space-y-6">
          <h2 className={h2}>Where it stands</h2>
          <dl className="grid gap-5 md:grid-cols-3">
            {p.stands.map((s) => (
              <div
                key={s.label}
                className="space-y-1 rounded-xl border border-ink-100 bg-white p-6"
              >
                <dt className="text-[15px] font-bold text-teal-700">{s.label}</dt>
                <dd className="text-base leading-relaxed text-ink-700">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ),
    },
    {
      id: "questions",
      body: (
        <div className="space-y-10">
          <h2 className={h2}>Questions</h2>
          <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {p.faqs.map((f) => (
              <div key={f.q} className="space-y-2">
                <dt className="text-lg font-bold text-ink">{f.q}</dt>
                <dd className="text-base leading-relaxed text-ink-700">
                  {f.a}
                  {f.link && (
                    <span className="block">
                      <ArrowLink href={f.link.href}>{f.link.label}</ArrowLink>
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {p.help && (
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-xl border border-teal-100 bg-teal-50 p-7">
              <div className="max-w-xl space-y-2">
                <h2 className="text-xl font-bold text-ink">{p.help.title}</h2>
                <p className="text-base leading-relaxed text-ink-700">{p.help.text}</p>
              </div>
              <ButtonLink href={`mailto:${company.email}?subject=Help%20test%20a%20project`}>
                Email us
              </ButtonLink>
            </div>
          )}
        </div>
      ),
    },
    ...(related.length > 0
      ? [
          {
            id: "related",
            body: (
              <div className="space-y-8">
                <SectionHeader
                  title="Related projects"
                  link={{ href: "/projects", label: "See all projects" }}
                />
                <div className="grid gap-5 md:grid-cols-2">
                  {related.map((r) => (
                    <ProjectTextCard key={r.slug} project={r} />
                  ))}
                </div>
                {p.guide && (
                  <p className="text-base text-ink-700">
                    Free guide: <TextLink href={p.guide.href}>{p.guide.label}</TextLink>
                  </p>
                )}
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <ProjectJsonLd project={p} />
      <PageHeader
        eyebrow={p.name}
        title={p.title}
        description={p.intro}
        links={[
          ...(Demo ? [{ href: "#try", label: "Try it" }] : []),
          { href: "#what", label: p.does.length > 1 ? "What you can try" : p.does[0].title },
          { href: "#how", label: "How it works" },
          { href: "#details", label: "The details" },
          { href: "#status", label: "Where it stands" },
          { href: "#questions", label: "Questions" },
        ]}
      >
        <StatusLabels statuses={p.statuses} />
        <p className="max-w-2xl text-base text-ink-600">
          <strong className="text-ink">For:</strong> {p.audience}
        </p>
        <div className="pt-1">
          <ButtonLink href={p.button.href}>{p.button.label}</ButtonLink>
        </div>
      </PageHeader>

      {sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`scroll-mt-20 py-14 md:py-16 ${i % 2 ? "bg-ink-50" : "bg-white"}`}
        >
          <Container>{s.body}</Container>
        </section>
      ))}

      <CtaBand title="Tell us the outcome you need." />
    </>
  );
}

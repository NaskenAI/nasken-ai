import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { company } from "@/components/company";
import {
  buildProjects,
  howWeBuild,
  projectGroups,
  projectPath,
  statusMeanings,
} from "@/components/projectsData";
import { pageMetadata } from "@/components/seo";
import { ButtonLink, Chip, Container, CtaBand, SectionHeader } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Healthcare AI and Payer Data Projects — Nasken",
  description:
    "Tools Nasken is building to check healthcare AI, test prior authorization rules and score payer data. Each one is labeled by its real status.",
  path: "/projects",
});

const words = ["None", "One", "Two", "Three", "Four", "Five", "Six"];

// Counted from the data, so it stays true when a project is published or hidden.
function tryLine() {
  const total = buildProjects.length;
  const ready = buildProjects.filter((p) => p.canTry).length;
  return `${words[ready]} of the ${words[total].toLowerCase()} have something you can try now.`;
}

export default function ProjectsPage() {
  const inUse = new Set(buildProjects.flatMap((p) => p.statuses));

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="What we're building"
        description={`Tools that check healthcare AI, test payer rules and measure data quality. ${tryLine()} Each one says how far along it is.`}
      />

      {projectGroups.map((g, i) => {
        const items = buildProjects.filter((p) => p.group === g.id);
        if (items.length === 0) return null;
        return (
          <section key={g.id} className={`py-16 md:py-20 ${i % 2 ? "bg-ink-50" : "bg-white"}`}>
            <Container className="space-y-8">
              <SectionHeader title={g.title} />
              <div
                className={`grid gap-5 md:grid-cols-2 ${items.length > 2 ? "lg:grid-cols-3" : ""}`}
              >
                {items.map((p) => (
                  <ProjectCard
                    key={p.slug}
                    slug={p.slug}
                    title={p.name}
                    text={p.menuLine}
                    audience={p.audience}
                    statuses={p.statuses}
                    links={[{ label: "See the project", href: projectPath(p.slug) }]}
                  />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-6">
            <SectionHeader title="What the labels mean" />
            <dl className="space-y-4">
              {statusMeanings
                .filter((m) => inUse.has(m.status))
                .map((m) => (
                  <div key={m.status} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt>
                      <Chip tone="status">{m.status}</Chip>
                    </dt>
                    <dd className="text-base leading-relaxed text-ink-700 first-letter:uppercase">
                      {m.text}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
          <div className="space-y-6">
            <SectionHeader title="How we build" />
            <ul className="space-y-4">
              {howWeBuild.map((h) => (
                <li key={h.title} className="border-l-[3px] border-teal-500 pl-4 leading-relaxed">
                  <p className="text-lg font-bold text-ink">{h.title}</p>
                  <p className="text-base text-ink-700">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50 py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-2xl bg-teal-800 p-7 md:p-10">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
                Help us test
              </h2>
              <p className="text-base leading-relaxed text-teal-50">
                We&apos;re looking for clinicians, utilization review nurses and payer data teams
                to review made-up cases and tell us where we&apos;re wrong. Email us if
                that&apos;s you.
              </p>
            </div>
            <ButtonLink
              href={`mailto:${company.email}?subject=Help%20test%20a%20project`}
              variant="accent"
            >
              Email us
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand title="Tell us the outcome you need." />
    </>
  );
}

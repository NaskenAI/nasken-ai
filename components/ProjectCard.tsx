import { ArrowLink, Chip } from "@/components/ui";
import { projectPath, type BuildProject, type ProjectStatus } from "@/components/projectsData";

export function StatusLabels({ statuses }: { statuses: ProjectStatus[] }) {
  return (
    <ul aria-label="Status" className="flex flex-wrap gap-2">
      {statuses.map((s) => (
        <li key={s}>
          <Chip tone="status">{s}</Chip>
        </li>
      ))}
    </ul>
  );
}

// Used on /projects, the home page and under "Related projects".
export default function ProjectCard({
  project: p,
  showAudience = false,
}: {
  project: BuildProject;
  showAudience?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-7">
      <StatusLabels statuses={p.statuses} />
      <h3 className="text-xl font-bold text-ink">{p.name}</h3>
      <p className="text-base leading-relaxed text-ink-700">{p.menuLine}</p>
      {showAudience && (
        <p className="text-[15px] leading-relaxed text-ink-500">
          <strong className="text-ink">For:</strong> {p.audience}
        </p>
      )}
      <div className="mt-auto">
        <ArrowLink href={projectPath(p.slug)}>
          See the project<span className="sr-only">: {p.name}</span>
        </ArrowLink>
      </div>
    </div>
  );
}

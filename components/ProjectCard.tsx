import { Cover } from "@/components/ResourceCover";
import { SmartLink } from "@/components/ui";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// One card for a project or tool: picture, status labels, name and links.
// With one link the whole card is clickable; with more, each link is.
export default function ProjectCard({
  slug,
  title,
  text,
  audience,
  statuses,
  links = [],
}: {
  // Chooses the picture in ResourceCover.tsx.
  slug: string;
  title: string;
  text: string;
  audience?: string;
  statuses: string[];
  links?: { label: string; href: string }[];
}) {
  const single = links.length === 1;
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white ${
        single ? "transition-shadow focus-within:shadow-lg hover:shadow-lg" : ""
      }`}
    >
      <Cover slug={slug} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <ul aria-label="Status" className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <li
              key={s}
              className="rounded-full bg-coral-50 px-2.5 py-1 text-[13px] font-semibold text-coral-700"
            >
              {s}
            </li>
          ))}
        </ul>
        <h3 className="text-xl font-bold leading-snug text-ink">{title}</h3>
        <p className="text-base leading-relaxed text-ink-700">{text}</p>
        {audience && (
          <p className="text-[15px] leading-relaxed text-ink-500">
            <strong className="text-ink">For:</strong> {audience}
          </p>
        )}
        {links.length > 0 && (
          <div className="mt-auto flex flex-col items-start pt-1">
            {links.map((l) => {
              const Icon = l.href.startsWith("http") ? ArrowUpRight : ArrowRight;
              return (
                <SmartLink
                  key={l.href}
                  href={l.href}
                  className={`inline-flex min-h-11 items-center gap-2 text-base font-bold text-teal-700 hover:text-teal-800 ${
                    single
                      ? "after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                      : ""
                  }`}
                >
                  {l.label}
                  <span className="sr-only">: {title}</span>
                  <Icon size={17} aria-hidden="true" />
                </SmartLink>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

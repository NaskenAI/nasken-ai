import { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

// Dark banner at the top of inner pages, matching the home-page hero.
// Any <span> in the title is rendered as the teal accent.
export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-16 pb-16 md:pt-24 md:pb-20">

      <div className="relative max-w-4xl px-6 lg:px-10">
        <div className="text-sm font-medium text-teal-300 mb-5">
          {eyebrow}
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-semibold text-white leading-[1.08] text-balance">
          {title}
        </h1>

        {description && (
          <p className="mt-6 text-lg md:text-xl text-ink-300 max-w-2xl leading-relaxed text-balance">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

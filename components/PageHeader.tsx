import { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(14,124,123,0.35),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern-dark bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-teal-300 text-xs font-medium tracking-wide uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-soft" />
            {eyebrow}
          </div>
        )}

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] text-balance [&_span]:text-teal-300">
          {title}
        </h1>

        {description && (
          <p className="mt-6 text-lg md:text-xl text-ink-300 max-w-2xl mx-auto leading-relaxed text-balance">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

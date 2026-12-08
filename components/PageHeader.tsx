import { ReactNode } from "react";

interface PageHeaderProps {
  /** Kept for the legal pages, which pass one; not displayed. */
  eyebrow?: string;
  title: ReactNode;
  description?: string;
}

// Plain, left-aligned page heading for inner pages.
export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="container-content pt-12 sm:pt-16">
      <h1>{title}</h1>
      {description && <p className="mt-4 max-w-prose text-lg text-ink-muted">{description}</p>}
    </section>
  );
}

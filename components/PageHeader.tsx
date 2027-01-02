import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  // In-page links shown as pills under the description, e.g. to sections.
  links?: { href: string; label: string }[];
  // Shown between the description and the links, such as labels and a button.
  children?: ReactNode;
  // A picture on the right, on wide screens only.
  art?: ReactNode;
}

// Light banner at the top of inner pages.
export default function PageHeader({
  eyebrow,
  title,
  description,
  links,
  children,
  art,
}: PageHeaderProps) {
  return (
    <section className="bg-ink-50 border-b border-ink-100">
      <Container
        className={`py-14 md:py-16 ${art ? "items-center gap-12 lg:grid lg:grid-cols-[1fr_27rem]" : ""}`}
      >
        <div className="space-y-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl md:text-5xl font-extrabold tracking-tight text-ink leading-[1.1] text-balance">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-lg text-ink-600 leading-relaxed">{description}</p>
          )}
          {children}
          {links && links.length > 1 && (
            <nav aria-label="On this page" className="flex flex-wrap gap-2.5 pt-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink-200 bg-white px-4 text-[15px] font-semibold text-ink hover:border-teal-400"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        {art && <div className="hidden lg:block">{art}</div>}
      </Container>
    </section>
  );
}

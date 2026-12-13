import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServiceDemo } from "@/components/servicesData";

// The "see it" link under each service. Renders nothing when a service has
// no demo; the gap is tracked with TODO(demo) in servicesData.ts.
export default function ServiceDemoLink({ demo }: { demo: ServiceDemo | null }) {
  if (!demo) return null;
  const className =
    "inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 underline underline-offset-2 hover:text-teal-800";
  return (
    <div className="mt-6 pt-5 border-t border-ink-100">
      <p className="text-sm text-ink-500 font-semibold mb-1.5">See related work</p>
      {demo.external ? (
        <a href={demo.href} target="_blank" rel="noopener noreferrer" className={className}>
          {demo.label}
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <Link href={demo.href} className={className}>
          {demo.label}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
      <p className="mt-1 text-sm text-ink-500 leading-relaxed">{demo.note}</p>
    </div>
  );
}

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

// A row that folds open. Plain HTML, so it works without JavaScript, and a
// browser's "find in page" can open it.
export default function Accordion({
  id,
  title,
  open = false,
  children,
}: {
  id?: string;
  title: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      id={id}
      open={open}
      className="group scroll-mt-24 rounded-2xl border border-ink-200 bg-white"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-6 py-4 hover:bg-teal-50 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-bold leading-snug text-ink">{title}</h3>
        <ChevronDown
          size={22}
          aria-hidden="true"
          className="shrink-0 text-teal-600 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-5 px-6 pb-6 pt-1 text-base leading-relaxed text-ink-700">
        {children}
      </div>
    </details>
  );
}

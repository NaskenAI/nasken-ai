import type { LucideIcon } from "lucide-react";

// A small teal square with an icon, beside a card's heading. Decorative.
export default function IconTile({
  icon: Icon,
  onDark = false,
  onTint = false,
}: {
  icon: LucideIcon;
  onDark?: boolean;
  // White tile, for use on a light teal background.
  onTint?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
        onDark
          ? "bg-teal-700 text-teal-100"
          : onTint
            ? "bg-white text-teal-600"
            : "bg-teal-50 text-teal-600"
      }`}
    >
      <Icon size={24} strokeWidth={2} />
    </span>
  );
}

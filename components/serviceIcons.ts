import {
  Cpu,
  Database,
  FileText,
  Gauge,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

// Icon per service slug, shared by the home-page tabs and the /services blocks.
export const serviceIcons: Record<string, LucideIcon> = {
  "ai-governance": ShieldCheck,
  "document-automation": FileText,
  "data-engineering": Database,
  "edge-ai": Cpu,
  "inference-cost": Gauge,
};

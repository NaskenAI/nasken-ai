import { Bot, Cloud, Database, Workflow, type LucideIcon } from "lucide-react";

// Icon per service slug, shared by the home-page tabs and the /services blocks.
export const serviceIcons: Record<string, LucideIcon> = {
  "ai-agents": Bot,
  "cloud-engineering": Cloud,
  "crm-automation": Workflow,
  "fhir-engineering": Database,
};

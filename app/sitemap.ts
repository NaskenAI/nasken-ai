import type { MetadataRoute } from "next";
import { customers } from "@/components/customersData";
import { buildProjects, projectPath } from "@/components/projectsData";
import { articles } from "@/components/siteData";

// Served at /sitemap.xml. Add a path here when a new page is published, and
// update the date when a page's content changes.
const base = "https://www.nasken.ai";

const updated = "2026-12-31";
// The projects pages, and the pages that changed with them.
const projectsUpdated = "2027-01-01";

const pages: [path: string, lastModified: string][] = [
  ["", projectsUpdated],
  ["/services", projectsUpdated],
  ["/projects", projectsUpdated],
  ...buildProjects.map((p): [string, string] => [projectPath(p.slug), projectsUpdated]),
  ["/rural-health", projectsUpdated],
  ["/industries", projectsUpdated],
  ["/about", projectsUpdated],
  ["/government", updated],
  ["/government/capability-statement", updated],
  ["/boston", updated],
  ["/new-england", updated],
  ...customers.map((c): [string, string] => [`/for/${c.slug}`, updated]),
  ["/assessment", updated],
  ["/contact", updated],
  ["/security", updated],
  ["/accessibility", updated],
  ["/ai-use", updated],
  ["/privacy", "2026-12-28"],
  ["/terms", "2026-12-04"],
  ["/resources", updated],
  // The guides gained bylines on this date, after some were last reviewed.
  ...articles.map((r): [string, string] => [
    r.href,
    r.lastReviewed > updated ? r.lastReviewed : updated,
  ]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: `${base}${path}`, lastModified }));
}

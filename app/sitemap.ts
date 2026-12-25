import type { MetadataRoute } from "next";
import { customers } from "@/components/customersData";
import { guides, hasResources, questions } from "@/components/resourcesData";

// Served at /sitemap.xml. Add a path here when a new page is published.
const base = "https://www.nasken.ai";

const paths = [
  "",
  "/services",
  "/industries",
  "/about",
  "/boston",
  ...customers.map((c) => `/for/${c.slug}`),
  "/assessment",
  "/contact",
  "/privacy",
  "/terms",
  // /resources returns 404 until it has content, so list it only then.
  ...(hasResources ? ["/resources", ...[...guides, ...questions].map((r) => r.href)] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${base}${path}` }));
}

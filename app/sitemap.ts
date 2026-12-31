import type { MetadataRoute } from "next";
import { customers } from "@/components/customersData";
import { articles } from "@/components/siteData";

// Served at /sitemap.xml. Add a path here when a new page is published.
const base = "https://www.nasken.ai";

const paths = [
  "",
  "/services",
  "/rural-health",
  "/industries",
  "/about",
  "/boston",
  "/new-england",
  ...customers.map((c) => `/for/${c.slug}`),
  "/assessment",
  "/contact",
  "/privacy",
  "/terms",
  "/resources",
  ...articles.map((r) => r.href),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${base}${path}` }));
}

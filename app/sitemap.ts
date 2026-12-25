import type { MetadataRoute } from "next";
import { hasResources } from "@/components/resourcesData";

// Served at /sitemap.xml. Add a path here when a new page is published.
const base = "https://www.nasken.ai";

const paths = [
  "",
  "/services",
  "/products",
  "/industries",
  "/work",
  "/about",
  "/boston",
  "/contact",
  "/privacy",
  "/terms",
  // /resources returns 404 until it has content, so list it only then.
  ...(hasResources ? ["/resources", "/resources/ai-inventory-template"] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${base}${path}` }));
}

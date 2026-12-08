import type { MetadataRoute } from "next";

// Live pages only. Base URL matches metadataBase in app/layout.tsx.
const base = "https://www.nasken.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${base}${path}`,
  }));
}

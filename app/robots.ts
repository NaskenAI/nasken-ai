import type { MetadataRoute } from "next";

// Served at /robots.txt. Lets every crawler in and points it to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://www.nasken.ai/sitemap.xml",
    host: "https://www.nasken.ai",
  };
}

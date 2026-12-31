import type { Metadata } from "next";

// The link-preview image made by app/opengraph-image.tsx. Pages that set their
// own `openGraph` metadata must list it in `images`, or shared links to those
// pages show no picture (a page's openGraph replaces the layout's).
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Nasken: AI and data engineering for healthcare and health insurance",
};

// Names only the published services. Update if a service is published.
// Kept under about 155 characters so search results show it whole.
export const siteDescription =
  "AI governance, document automation and FHIR data engineering for healthcare providers, health tech companies and health insurers anywhere in the US.";

// Metadata for an ordinary page. `path` starts with a slash.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `https://www.nasken.ai${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Nasken",
      images: [shareImage],
      type: "website",
    },
  };
}

// Metadata for a guide or question page. `path` starts with a slash.
export function articleMetadata({
  title,
  description,
  path,
  date,
}: {
  title: string;
  description: string;
  path: string;
  date: string;
}): Metadata {
  const url = `https://www.nasken.ai${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Nasken",
      images: [shareImage],
      type: "article",
      publishedTime: date,
    },
  };
}

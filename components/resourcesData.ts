// Content for /resources: guides, white papers, blog posts and podcast episodes.
//
// The page and its "Resources" menu item appear only once at least one list
// below has an entry, and each section shows only when its list has entries.
// Add real, published items only: no placeholders or "coming soon" entries.

// A guide has its own page under app/resources/, often with a free template.
export type Guide = {
  title: string;
  // Short label above the title, e.g. "Health insurance · AI governance".
  topic: string;
  summary: string;
  // ISO date, e.g. "2027-01-15".
  date: string;
  href: string;
};

export type WhitePaper = {
  title: string;
  // Short label above the title, e.g. "Health insurance · AI governance".
  topic: string;
  summary: string;
  pages: number;
  // Link to the PDF, e.g. "/white-papers/ai-governance-health-insurers.pdf"
  // for a file saved in /public/white-papers.
  href: string;
};

export type BlogPost = {
  title: string;
  category: string;
  summary: string;
  // ISO date, e.g. "2027-01-15".
  date: string;
  readingMinutes: number;
  href: string;
};

export type PodcastEpisode = {
  number: number;
  title: string;
  guest: string;
  guestRole: string;
  minutes: number;
  href: string;
};

// The order here is the order on the page.
export const guides: Guide[] = [
  {
    title: "CMS-0057-F deadlines by plan type",
    topic: "Health insurance · Prior authorization",
    summary:
      "When the federal prior authorization rule applies to each type of plan, what the four APIs must do, and a free Excel readiness checklist.",
    date: "2026-12-25",
    href: "/resources/cms-0057-f-deadlines",
  },
  {
    title: "How to check AI scribe notes for errors",
    topic: "Healthcare providers · AI quality",
    summary:
      "Which errors to look for, how to review a sample of notes and how many to check, with a free Excel review sheet.",
    date: "2026-12-25",
    href: "/resources/ai-scribe-note-check",
  },
  {
    title: "AI inventory template for Massachusetts health insurers",
    topic: "Health insurance · AI governance",
    summary:
      "What the Division of Insurance can ask about your AI, what to record for each use, and a free Excel template mapped to Bulletin 2024-10.",
    date: "2026-12-25",
    href: "/resources/ai-inventory-template",
  },
];

export const whitePapers: WhitePaper[] = [];

export const blogPosts: BlogPost[] = [];

// Set the show's name when the first episode is published.
export const podcastName = "";

export const podcastEpisodes: PodcastEpisode[] = [];

export const hasResources =
  guides.length > 0 ||
  whitePapers.length > 0 ||
  blogPosts.length > 0 ||
  podcastEpisodes.length > 0;

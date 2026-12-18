// Content for /resources: white papers, blog posts and podcast episodes.
//
// The page and its "Resources" menu item appear only once at least one list
// below has an entry, and each section shows only when its list has entries.
// Add real, published items only: no placeholders or "coming soon" entries.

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

export const whitePapers: WhitePaper[] = [];

export const blogPosts: BlogPost[] = [];

// Set the show's name when the first episode is published.
export const podcastName = "";

export const podcastEpisodes: PodcastEpisode[] = [];

export const hasResources =
  whitePapers.length > 0 || blogPosts.length > 0 || podcastEpisodes.length > 0;

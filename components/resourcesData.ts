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

// A question page answers one plain question. Each has its own page under
// app/resources/, built with QuestionLayout in components/guide.tsx.
export type Question = {
  title: string;
  // Groups the questions on /resources by who is asking.
  reader: "Clinics and hospitals" | "Health insurers" | "Getting started";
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
    title: "21 questions to ask a healthcare AI vendor",
    topic: "All healthcare · Choosing a tool",
    summary:
      "What to ask before you buy, which answers to be careful of, and a free Excel scorecard that compares up to three tools.",
    date: "2026-12-25",
    href: "/resources/ai-vendor-questions",
  },
  {
    title: "How to plan an AI pilot in healthcare",
    topic: "All healthcare · Testing AI",
    summary:
      "Pick a small job, set goals, work out honest savings, then expand or stop. With a free Excel planner.",
    date: "2026-12-25",
    href: "/resources/ai-pilot-plan",
  },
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

// The home page shows the first four.
export const questions: Question[] = [
  {
    title: "How do I choose a healthcare AI consultant?",
    reader: "Getting started",
    summary: "Eight questions to ask before you hire one, and the warning signs.",
    date: "2026-12-25",
    href: "/resources/choose-healthcare-ai-consultant",
  },
  {
    title: "Can clinic staff use ChatGPT with patient information?",
    reader: "Clinics and hospitals",
    summary: "Which accounts are allowed, and what to do if it has already happened.",
    date: "2026-12-25",
    href: "/resources/chatgpt-patient-information",
  },
  {
    title: "Do patients have to agree to an AI scribe in Massachusetts?",
    reader: "Clinics and hospitals",
    summary: "What the state recording law says, and words staff can use.",
    date: "2026-12-25",
    href: "/resources/ai-scribe-patient-consent-massachusetts",
  },
  {
    title: "Can a health insurer use AI to deny care?",
    reader: "Health insurers",
    summary: "What Massachusetts and Medicare say about who makes the decision.",
    date: "2026-12-25",
    href: "/resources/ai-coverage-denials",
  },
  {
    title: "What should a clinic's AI policy say?",
    reader: "Clinics and hospitals",
    summary: "Eight short sections, with a free Word template to fill in.",
    date: "2026-12-25",
    href: "/resources/clinic-ai-policy",
  },
  {
    title: "What is FHIR?",
    reader: "Getting started",
    summary: "The health data standard, explained without the jargon.",
    date: "2026-12-25",
    href: "/resources/what-is-fhir",
  },
];

export const whitePapers: WhitePaper[] = [];

export const blogPosts: BlogPost[] = [];

// Set the show's name when the first episode is published.
export const podcastName = "";

export const podcastEpisodes: PodcastEpisode[] = [];

export const hasResources =
  guides.length > 0 ||
  questions.length > 0 ||
  whitePapers.length > 0 ||
  blogPosts.length > 0 ||
  podcastEpisodes.length > 0;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

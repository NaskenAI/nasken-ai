// Shared site copy: navigation, how we work, industries, engagement models,
// data handling, the founder and the FAQ.
//
// Rules: describe what we do and how. No clients, results, metrics,
// certifications or partner status that are not documented.

import { hasResources } from "@/components/resourcesData";

export type NavItem = { href: string; label: string };

// "Resources" appears only once resourcesData.ts has at least one item.
export const navItems: NavItem[] = [
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Our work" },
  ...(hasResources ? [{ href: "/resources", label: "Resources" }] : []),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const howWeWork = [
  {
    label: "01 · 2 weeks, fixed fee",
    title: "Assess",
    text: "A senior review of your AI plans, data and systems, ending in a ranked findings report and a roadmap.",
  },
  {
    label: "02",
    title: "Prepare data",
    text: "Get the data AI needs into shape: FHIR and HL7 interfaces, mapping and quality checks.",
  },
  {
    label: "03 · 4–6 week pilot",
    title: "Build",
    text: "A pilot on your own data, with the success measure agreed before work starts.",
  },
  {
    label: "04",
    title: "Adopt",
    text: "Training, usage tracking and governance, so the tool is used and stays under control.",
  },
];

// How an engagement runs, shown on /assessment and the /for pages. Each step
// is a promise to clients: change it here if it stops being true.
export const startSteps = [
  {
    title: "Talk",
    text: "A 30-minute call. We sign an NDA before you share anything detailed.",
  },
  {
    title: "Start small",
    text: "A two-week assessment at a fixed fee, or one project at a price agreed in advance.",
  },
  {
    title: "Know your team",
    text: "Before you sign, we tell you who will do the work, who employs them and where they are. If you need US-based staff, tell us at the start.",
  },
  {
    title: "Keep everything",
    text: "We work in your cloud account and tools, so the code, documents and data stay with you.",
  },
];

export type Industry = {
  slug: string;
  title: string;
  description: string;
  // The first three also appear on the home page.
  problems: string[];
  help: { label: string; href: string }[];
  relatedWork: string;
  firstStep: string;
  // The page written for this type of customer; see customersData.ts.
  page: { href: string; label: string };
  // false keeps the industry off the home page's "Who we work with" cards.
  onHome?: boolean;
  // Shown as an "Our commitment" list on /industries.
  commitments?: string[];
};

// Rural healthcare commitments, shown on /about and (short form) on
// /industries. Each one was confirmed by Sandesh in December 2026; keep them
// true. No discount is published: pricing is agreed per engagement.
export const ruralCommitments = [
  {
    title: "Pricing for small teams",
    short: "Pricing scoped to small rural teams and budgets",
    text: "We scope and price work to fit rural hospitals and clinics with small teams and budgets. Ask us when you get in touch.",
  },
  {
    title: "Free guides and tools",
    short: "Guides and open-source tools for small teams, free to use",
    text: "What we build for small rural teams, including guides and open-source tools, is free to use.",
  },
  {
    title: "State rural health programs",
    short: "Work under state Rural Health Transformation Program plans, starting in Massachusetts",
    text: "We're pursuing work under state Rural Health Transformation Program plans, starting in Massachusetts, where the plan funds better technology and connectivity for rural providers.",
  },
];

export const industries: Industry[] = [
  {
    slug: "providers",
    title: "Healthcare providers",
    description: "Hospitals, health systems, clinics, physician groups and labs.",
    problems: [
      "AI scribe notes that need checking before they're signed",
      "Legacy clinical data that new systems can't read",
      "AI tools adopted team by team, with no shared review process",
      "Staff time lost to re-keying between systems",
    ],
    help: [
      { label: "AI readiness and governance", href: "/services#ai-governance" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Data engineering and integration", href: "/services#data-engineering" },
    ],
    relatedWork:
      "scribecheck (open source) and the FHIR interoperability toolkit (in development)",
    firstStep: "The two-week assessment",
    page: { href: "/for/clinics-and-hospitals", label: "Help for clinics and hospitals" },
  },
  {
    slug: "health-tech",
    title: "Health tech companies",
    description:
      "Companies building clinical, digital health and health data products.",
    problems: [
      "EHR integration over FHIR and HL7",
      "AI features that need testing before launch",
      "Customers' legacy data to convert during onboarding",
      "Senior engineering capacity without a long hire",
    ],
    help: [
      { label: "Data engineering and integration", href: "/services#data-engineering" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Embedded engineers", href: "/services#engagement" },
    ],
    relatedWork:
      "The FHIR interoperability toolkit (in development) and scribecheck (open source)",
    firstStep: "A scoped pilot, or embedded engineers",
    page: { href: "/for/health-tech-companies", label: "Help for health tech companies" },
  },
  {
    slug: "health-insurers",
    title: "Health insurers",
    description: "Health plans and managed care organizations.",
    problems: [
      "Prior authorization requests and claims documents handled by hand",
      "FHIR APIs required under CMS-0057 from January 2027",
      "AI governance that state insurance regulators can review, such as under the NAIC model bulletin",
      "Member and provider data from many sources that doesn't match",
    ],
    help: [
      { label: "AI readiness and governance", href: "/services#ai-governance" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Data engineering and integration", href: "/services#data-engineering" },
    ],
    relatedWork: "The FHIR interoperability toolkit (in development)",
    firstStep: "The two-week assessment",
    page: { href: "/for/health-insurers", label: "Help for health insurers" },
  },
  {
    slug: "rural",
    title: "Rural hospitals and clinics",
    description:
      "Critical access hospitals, rural hospitals, rural health clinics and community health centers serving rural communities.",
    problems: [
      "Small IT teams running the same systems as large hospitals",
      "Patient data that doesn't move easily between hospitals, clinics and partners",
      "Staff time lost to documentation and re-keying",
      "Technology funding that comes with tight timelines and reporting",
    ],
    help: [
      { label: "AI readiness and governance", href: "/services#ai-governance" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Data engineering and integration", href: "/services#data-engineering" },
    ],
    relatedWork: "scribecheck, open source and free to use",
    firstStep: "The two-week assessment",
    page: { href: "/for/rural-health", label: "Help for rural hospitals and clinics" },
    onHome: false,
    commitments: ruralCommitments.map((c) => c.short),
  },
];

export const engagementModels = [
  {
    title: "Assessment",
    text: "Two weeks, at a fixed fee agreed before work starts. A ranked findings report, a roadmap and a walkthrough call.",
  },
  {
    title: "Pilot or project",
    text: "A defined result at a price agreed in advance. Pilots run 4–6 weeks on your own data.",
  },
  {
    title: "Embedded engineers",
    text: "Senior engineers working inside your team and tools.",
  },
];

// Confirm each of these is true before publishing.
export const dataHandling = [
  {
    title: "Built in your cloud.",
    text: "We work inside your AWS, Azure or Google Cloud account, so data and code stay with you.",
  },
  {
    title: "NDA first.",
    text: "We sign an NDA before the first detailed conversation.",
  },
  {
    title: "BAA for patient data.",
    text: "When a project involves protected health information, we sign a business associate agreement.",
  },
  {
    title: "Least access.",
    text: "Access is limited to what the work needs and removed when it ends.",
  },
];

export const founder = {
  name: "Sandesh GV",
  role: "founder",
  linkedin: "https://www.linkedin.com/in/sandeshgv/",
  facts: [
    "13+ years of software engineering at Bosch, Oracle and Meta",
    "IEEE Senior Member",
    "Member of the HIMSS digital transformation committee",
  ],
  // Path to a photo in /public, e.g. "/founder.jpg". Leave empty for none.
  photo: "",
};

export const principles = [
  {
    title: "The outcome is agreed first",
    text: "Before any build starts, we agree what success looks like and how it will be measured.",
  },
  {
    title: "Work you can inspect",
    text: "We publish our tools on GitHub, so you can judge our engineering before you hire us.",
    link: { label: "Our GitHub", href: "https://github.com/NaskenAI" },
  },
  {
    title: "Your data stays with you",
    text: "We work inside your own cloud account, under an NDA, and under a BAA when patient data is involved.",
  },
  {
    title: "Plain reports",
    text: "Findings come ranked by impact, written so your board can read them.",
  },
];

export const faqs = [
  {
    q: "What does it cost?",
    a: "The assessment is a fixed fee agreed before work starts. Pilots and projects are priced after it, once the scope is clear.",
  },
  {
    q: "How long does it take?",
    a: "Two weeks for the assessment and four to six weeks for a pilot on your own data.",
  },
  {
    q: "Can you work inside our systems?",
    a: "Yes. We work inside your own cloud account and tools, so your data and code stay with you.",
  },
  {
    q: "Do you handle patient data?",
    a: "Only when the work needs it, under a business associate agreement.",
  },
];

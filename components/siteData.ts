// Shared site copy: navigation, how we work, industries, engagement models,
// data handling, the founder and the FAQ.
//
// Rules: describe what we do and how. No clients, results, metrics,
// certifications or partner status that are not documented.

import { company } from "@/components/company";
import { hasResources } from "@/components/resourcesData";

export type NavItem = { href: string; label: string };

// "Resources" appears only once resourcesData.ts has at least one item.
export const navItems: NavItem[] = [
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/rural-health", label: "Rural health" },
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

export type Industry = {
  slug: string;
  title: string;
  description: string;
  // The first three also appear on the home page.
  problems: string[];
  help: { label: string; href: string }[];
  relatedWork: string;
  firstStep: string;
  // false keeps the industry off the home page's "Who we work with" cards.
  onHome?: boolean;
  // Shown as an "Our commitment" list on /industries.
  commitments?: string[];
};

// Rural healthcare commitments, shown on /rural-health and (short form) on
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

// Copy for /rural-health. Keep each status as it really is: say so here when a
// tool is released or first used with patients, not before.
export type RuralWork = {
  title: string;
  statuses: string[];
  text: string;
  links?: { label: string; href: string }[];
};

export const ruralHealth: {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  intro: string;
  work: { title: string; items: RuralWork[] };
  audience: { title: string; items: string[] };
  help: {
    title: string;
    items: { title: string; text: string; link: { label: string; href: string } }[];
  };
  programFit: {
    title: string;
    intro: string;
    head: [string, string, string];
    rows: { work: string; use: string; states: string }[];
    note: string;
    source: { label: string; href: string };
  };
  commitmentTitle: string;
  // Titles come from resourcesData.ts; a guide that isn't there is left out.
  guides: { title: string; hrefs: string[] };
  // Program facts come from the linked sources. Recheck them, and update the
  // date in `checked`, when you edit.
  glance: {
    title: string;
    points: string[];
    text: string;
    sources: { label: string; href: string }[];
    checked: string;
  };
  questions: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string };
} = {
  meta: {
    title: "Rural health — Nasken AI",
    description:
      "What Nasken is building for rural hospitals and clinics, how we help small teams, and how our work fits the CMS Rural Health Transformation Program.",
  },
  eyebrow: "Rural health",
  title: "Technology that works for rural hospitals and clinics",
  intro:
    "Rural hospitals and clinics need the same AI and data work as large health systems, usually with much smaller teams and budgets. Here is what we're building for them and how we work with them.",
  work: {
    title: "What we're working on",
    items: [
      {
        title: "Remote patient monitoring",
        statuses: ["In development"],
        text: "Software that lets care teams follow patients' home readings, such as blood pressure and glucose, between visits, so they can see who may need a check-in.",
      },
      {
        title: "scribecheck",
        statuses: ["Open source", "Pre-alpha"],
        text: "Checks AI-written clinical notes against the consultation transcript and flags omissions, changed facts and unsupported statements. Free to use.",
        links: [
          { label: "View on GitHub", href: "https://github.com/NaskenAI/scribecheck" },
          {
            label: "How to check AI scribe notes for errors",
            href: "/resources/ai-scribe-note-check",
          },
        ],
      },
      {
        title: "Interoperability",
        statuses: ["In development"],
        text: "Tools we're building to convert legacy clinical data, such as spreadsheets and CSV exports, into FHIR, so records can move between hospitals, clinics and partners.",
        links: [{ label: "Discuss a pilot", href: "/contact" }],
      },
    ],
  },
  audience: {
    title: "Who we work with",
    items: [
      "Critical access hospitals",
      "Rural hospitals",
      "Rural health clinics",
      "Community health centers serving rural areas",
      "State agencies and lead contractors running rural health programs",
    ],
  },
  help: {
    title: "How we can help",
    items: [
      {
        title: "Get patient data moving",
        text: "Connect systems and convert legacy spreadsheet and CSV data to FHIR, so records move between hospitals, clinics and partners. Every conversion comes with a data-quality report.",
        link: { label: "Data engineering and integration", href: "/services#data-engineering" },
      },
      {
        title: "Cut documentation and re-keying",
        text: "Take re-keying and manual checking out of clinical paperwork, and check AI scribe notes against the consultation transcript before they're signed. A person reviews anything consequential.",
        link: { label: "Workflow and document automation", href: "/services#document-automation" },
      },
      {
        title: "Adopt AI safely",
        text: "List the AI tools in use and the data they touch, rate each one for risk and value, and write a policy your staff can follow.",
        link: { label: "AI readiness and governance", href: "/services#ai-governance" },
      },
      {
        title: "Plan funded technology projects",
        text: "Our two-week assessment, at a fixed fee, gives you a ranked findings report and a roadmap for scoping grant-funded technology work, with success measures agreed before anything is built.",
        link: { label: "Book a 30-minute call", href: company.booking },
      },
    ],
  },
  programFit: {
    title: "How our work fits the program",
    intro:
      "The Rural Health Transformation Program lets states fund technology for rural care. Here is where our work relates to the uses of funds set in law.",
    head: ["Our work", "Related use of program funds", "What states are funding"],
    rows: [
      {
        work: "Remote patient monitoring",
        use: "Consumer-facing technology for preventing and managing chronic disease",
        states:
          "Many states' first-year plans include remote patient monitoring for chronic disease, including Massachusetts.",
      },
      {
        work: "scribecheck",
        use: "Training and technical assistance to adopt technology-enabled care, including AI",
        states:
          "Several states are funding AI scribe and documentation tools for rural providers, such as Vermont, Oregon and Wisconsin.",
      },
      {
        work: "Interoperability",
        use: "Technical assistance, software and hardware for major information technology upgrades",
        states:
          "Most states' technology plans include health information exchange or data sharing. Massachusetts' plan includes an initiative on technology interoperability and connectivity.",
      },
    ],
    note: "Each state decides which uses it funds and how it buys. This table shows where our work relates to the program. It does not mean a project is approved or funded.",
    source: {
      label: "CMS summary of states' technology activities, September 2026",
      href: "https://www.medicaid.gov/resources-for-states/rural-health/rhtp-resources/RHTP_Focus_Areas_06_Technology.pdf",
    },
  },
  commitmentTitle: "Our commitment",
  guides: {
    title: "Free guides for small teams",
    hrefs: [
      "/resources/ai-scribe-note-check",
      "/resources/clinic-ai-policy",
      "/resources/chatgpt-patient-information",
      "/resources/ai-scribe-patient-consent-massachusetts",
    ],
  },
  glance: {
    title: "The Rural Health Transformation Program at a glance",
    points: [
      "$50 billion from CMS over five federal fiscal years, 2026 to 2030: $10 billion a year.",
      "Only states apply to CMS. Rural hospitals, clinics and vendors take part through their state's program, for example through its grant rounds, subawards and contracts.",
      "Each state funds at least three of ten uses set in law. Three are about technology: patient-facing tools for chronic disease, help adopting technology-enabled care such as remote monitoring and AI, and IT software, hardware and cybersecurity.",
      "CMS announced second-year awards to all 50 states in November 2026.",
      "Massachusetts' plan has seven initiatives. One, Enhancing Technology Interoperability and Connectivity, upgrades rural providers' technology.",
    ],
    text: "We're pursuing work under these plans, starting in Massachusetts, and we're open to working as a subcontractor on larger teams.",
    sources: [
      {
        label: "CMS: Rural Health Transformation Program",
        href: "https://www.medicaid.gov/resources-for-states/rural-health",
      },
      {
        label: "Massachusetts rural health transformation",
        href: "https://www.mass.gov/info-details/rural-health-transformation-in-massachusetts",
      },
    ],
    checked: "Checked December 28, 2026.",
  },
  questions: {
    title: "Questions rural teams ask",
    items: [
      {
        q: "Can our hospital apply to the program directly?",
        a: "No. Only states apply to CMS. Hospitals and clinics take part through their state's program, for example by applying to its grant rounds or responding to its requests for proposals. Watch your state health or Medicaid agency's rural health transformation page.",
      },
      {
        q: "Which technology can the program pay for?",
        a: "That depends on your state's plan. The uses set in law include patient-facing tools for chronic disease, help adopting technology-enabled care such as remote monitoring and AI, and IT software, hardware and cybersecurity.",
      },
      {
        q: "Do you only work in Massachusetts?",
        a: "Massachusetts is where we're starting. If you're in another state, get in touch.",
      },
      {
        q: "Can you join a larger team?",
        a: "Yes. We're open to working as a subcontractor on teams bidding for or delivering state rural health work.",
      },
      {
        q: "What does it cost?",
        a: "We scope and price work for small rural teams and budgets. The two-week assessment is a fixed fee agreed before work starts.",
      },
      {
        q: "Who does the work, and where is patient data kept?",
        a: "For grant-funded work, we can staff the project in the US and keep patient data in the US. We work inside your own cloud account, and sign a business associate agreement when patient data is involved.",
      },
    ],
  },
  cta: {
    title: "Work with us on rural health",
    text: "Tell us about your hospital, clinic or program. We reply within 1–2 business days.",
  },
};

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

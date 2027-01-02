// Shared site copy: navigation, how we work, industries, engagement models,
// data handling, the founder and the FAQ.
//
// Rules: describe what we do and how. No clients, results, metrics,
// certifications or partner status that are not documented.

import { company } from "@/components/company";
import { scribecheck } from "@/components/projectsData";

export type NavLink = { href: string; label: string };
// An item with `children` opens a menu and is not a link itself. `projects`
// marks the wide menu built from projectsData.ts.
export type NavItem =
  | NavLink
  | { label: string; children: NavLink[] }
  | { label: string; href: string; projects: true };

export const navItems: NavItem[] = [
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { label: "Projects", href: "/projects", projects: true },
  {
    label: "Who we work with",
    children: [
      { href: "/rural-health", label: "Rural health" },
      { href: "/government", label: "Government" },
    ],
  },
  { href: "/resources", label: "Resources" },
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
    text: "Everyone who will work on your project is named in the statement of work, before work begins.",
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
  // Joined into one line. Parts with an `href` are links.
  relatedWork: { text: string; href?: string }[];
  firstStep: string;
  // The page written for this type of customer: see customersData.ts, or
  // ruralHealth above for rural.
  page: { href: string; label: string };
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
    text: "Our guides and open-source tools are free to use.",
  },
  {
    title: "State rural health programs",
    short: "Open to work under any state's Rural Health Transformation Program plan",
    text: "We're open to work under any state's Rural Health Transformation Program plan, whether we lead the work or join a larger team.",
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
  // Links in the header to sections of the page.
  jumpLinks: { label: string; href: string }[];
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
  // Titles come from `resources` below; a guide that isn't there is left out.
  guides: { title: string; hrefs: string[] };
  // Program facts come from the linked sources. Recheck them, and update the
  // date in `checked`, when you edit.
  glance: {
    title: string;
    groups: { title: string; points: string[] }[];
    text: string;
    statePlans: { title: string; links: { label: string; href: string }[] };
    sources: { label: string; href: string }[];
    checked: string;
  };
  funding: {
    title: string;
    intro: string;
    items: { title: string; text: string; links: { label: string; href: string }[] }[];
    text: string;
    checked: string;
  };
  monitoringRules: {
    title: string;
    intro: string;
    points: string[];
    note: string;
    sources: { label: string; href: string }[];
    checked: string;
  };
  questions: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string };
} = {
  meta: {
    title: "Rural health — Nasken",
    description:
      "What Nasken is building for rural hospitals and clinics, how we help small teams, and how our work fits the CMS Rural Health Transformation Program.",
  },
  eyebrow: "Rural health",
  title: "Technology that works for rural hospitals and clinics",
  intro:
    "Rural hospitals and clinics need the same AI and data work as large health systems, usually with much smaller teams and budgets. Here is what we're building for them and how we work with them.",
  jumpLinks: [
    { label: "What we're building", href: "#work" },
    { label: "How we help", href: "#help" },
    { label: "The program", href: "#program" },
    { label: "Other funding", href: "#funding" },
    { label: "Questions", href: "#questions" },
  ],
  work: {
    title: "What we're working on",
    items: [
      {
        title: "Remote patient monitoring",
        statuses: ["Planned"],
        text: "Planned software to let care teams follow patients' home readings, such as blood pressure and glucose, between visits, so they can see who may need a check-in.",
      },
      {
        title: scribecheck.name,
        statuses: scribecheck.statuses,
        text: "Checks AI-written clinical notes against the consultation transcript and flags omissions, changed facts and unsupported statements. Free to use.",
        links: [
          { label: "About scribecheck", href: scribecheck.href },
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
        link: { label: "Book a 30-minute scoping call", href: company.booking },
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
          "Many states' first-year plans include remote patient monitoring for chronic disease.",
      },
      {
        work: "scribecheck",
        use: "Training and technical assistance to adopt technology-enabled care, including AI",
        states:
          "Several states' first-year plans include AI scribe and documentation tools for rural providers, such as Vermont, Oregon and Wisconsin.",
      },
      {
        work: "Interoperability",
        use: "Technical assistance, software and hardware for major information technology upgrades",
        states:
          "Most states' technology plans include health information exchange or data sharing.",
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
      "/resources/choose-healthcare-ai-consultant",
    ],
  },
  glance: {
    title: "The Rural Health Transformation Program at a glance",
    groups: [
      {
        title: "How it works",
        points: [
          "$50 billion from CMS over five federal fiscal years, 2026 to 2030: $10 billion a year.",
          "Every state gets at least $100 million a year. CMS shares out the rest based on factors including each state's plan and policy actions.",
          "Only states apply to CMS. Rural hospitals, clinics and vendors take part through their state's program, for example through its grant rounds, subawards and contracts.",
          "Each state runs its own program, with its own initiatives, grant rounds and procurements.",
          "CMS announced second-year awards to all 50 states in November 2026.",
        ],
      },
      {
        title: "Rules that shape technology projects",
        points: [
          "Each state funds at least three of ten uses set in law. Three are about technology: patient-facing tools for chronic disease, help adopting technology-enabled care such as remote monitoring and AI, and IT software, hardware and cybersecurity.",
          "States must commit each year's award within that year's budget period and spend it by the end of the next federal fiscal year. For first-year funds, the spending deadline is September 30, 2027.",
          "Replacing an EHR is capped at 5% of a state's award where a HITECH-certified system was already in place on September 1, 2025. Upgrades, new modules, interfaces and added functions for an existing system aren't held to that cap.",
        ],
      },
    ],
    text: "Whichever state you're in, get in touch to discuss technology work under its plan. We can lead the work or join a larger team as a subcontractor.",
    statePlans: {
      title: "Find your state's plan",
      links: [
        {
          label: "CMS: summaries of all 50 state plans (PDF)",
          href: "https://www.cms.gov/files/document/rht-program-state-provided-abstracts.pdf",
        },
        {
          label: "Rural Health Information Hub: state programs and applications",
          href: "https://www.ruralhealthinfo.org/resources/lists/rht-applications",
        },
      ],
    },
    sources: [
      {
        label: "CMS: Rural Health Transformation Program",
        href: "https://www.medicaid.gov/resources-for-states/rural-health",
      },
      {
        label: "CMS: Year 2 awards",
        href: "https://www.cms.gov/newsroom/fact-sheets/rural-health-transformation-program-year-2-awards",
      },
      {
        label: "CMS: post-award FAQ, September 2026 (PDF)",
        href: "https://www.medicaid.gov/resources-for-states/rural-health/rhtp-resources/RHTP-Post-Award-FAQ-09-2026.pdf",
      },
      {
        label: "HIMSS: Rural Health Transformation Program FAQ",
        href: "https://www.himss.org/resources/faq-cms-rural-health-transformation-program/",
      },
      {
        label:
          "CMS notice of funding opportunity CMS-RHT-26-001 (PDF, copy hosted by Indiana)",
        href: "https://secure.in.gov/grow-rural-health/files/Appendix-1-CMS-NOFO.pdf",
      },
    ],
    checked: "Last checked December 28, 2026.",
  },
  funding: {
    title: "Other federal funding for rural health technology",
    intro:
      "The Rural Health Transformation Program isn't the only source. Two long-running federal programs also pay for rural health technology.",
    items: [
      {
        title: "FCC Rural Health Care Program: Healthcare Connect Fund",
        text: "A flat 65% discount on eligible broadband and telecommunications services for eligible rural health care providers, applying alone or as a consortium. The filing window for funding year 2027 (July 2027 to June 2028) is December 1, 2026 to April 1, 2027. USAC lists the window for each later year.",
        links: [
          {
            label: "USAC: funding year dates and filing windows",
            href: "https://www.usac.org/rural-health-care/additional-program-guidance/funding-year-overview/",
          },
          {
            label: "FCC: summary of the Rural Health Care Program",
            href: "https://www.fcc.gov/node/25955",
          },
        ],
      },
      {
        title: "USDA Distance Learning and Telemedicine Grants",
        text: "Grants for telemedicine equipment, hardware, network components and software in rural communities of 20,000 or fewer residents. About $27 million was available in the 2026 round, which closed on June 30, 2026. Check USDA's page for any later round.",
        links: [
          {
            label: "USDA: Distance Learning and Telemedicine Grants",
            href: "https://www.rd.usda.gov/programs-services/telecommunications-programs/distance-learning-telemedicine-grants",
          },
        ],
      },
    ],
    text: "If you're applying, we can help scope the technology side of the project.",
    checked: "Last checked December 31, 2026.",
  },
  monitoringRules: {
    title: "Remote patient monitoring: Medicare rules for rural clinics",
    intro:
      "If you're planning remote monitoring, these Medicare rules shape how the program runs.",
    points: [
      "Rural health clinics and federally qualified health centers can bill Medicare separately for remote patient monitoring, with the patient's consent and an established patient relationship.",
      "Under the 2027 rule (effective January 1, 2027), new remote monitoring has to begin with a separately billable initiating visit, and the clinician has to discuss monitoring with the patient at that visit. Patients already being monitored before that date don't need one.",
      "A rule requiring monitoring to be done by clinical staff the practice employs takes effect on January 1, 2029. Outside monitoring vendors are allowed through December 31, 2028, under Medicare's existing billing and supervision rules.",
    ],
    note: "Rural health clinics and health centers are paid under their own Medicare rules. This is a summary, not billing advice, so confirm with your Medicare administrative contractor how these rules apply to you before you bill.",
    sources: [
      {
        label: "HHS: Billing Medicare as a safety net provider",
        href: "https://telehealth.hhs.gov/providers/billing-and-reimbursement/billing-medicare-as-a-safety-net-provider",
      },
      {
        label: "CMS: 2027 Physician Fee Schedule final rule",
        href: "https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule",
      },
      {
        label: "Federal Register: CY 2027 Physician Fee Schedule final rule",
        href: "https://www.federalregister.gov/documents/2026/11/09/2026-22743/medicare-and-medicaid-programs-cy-2027-payment-policies-under-the-physician-fee-schedule-and-other",
      },
      {
        label: "Forvis Mazars: what the 2027 rule means for rural health clinics",
        href: "https://www.forvismazars.us/forsights/2026/12/what-the-2027-medicare-pfs-final-rule-means-for-rhcs",
      },
    ],
    checked: "Last checked December 31, 2026.",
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
        q: "Can program funds pay for a new EHR?",
        a: "Replacing an EHR is capped at 5% of a state's award where a HITECH-certified system was already in place on September 1, 2025. Upgrades, new modules, interfaces and added functions for an existing system aren't held to that cap. Your state decides what it funds.",
      },
      {
        q: "How long do states have to spend the money?",
        a: "States must commit each year's award within that year's budget period and spend it by the end of the next federal fiscal year. For first-year funds, that's September 30, 2027, so funded projects often run on tight timelines.",
      },
      {
        q: "Can a company from another state work on our project?",
        a: "That's up to your state. Each state chooses who does funded work through its own grants, subawards and procurement rules, so check your state's rules first. We can work with you from anywhere in the US.",
      },
      {
        q: "Which states do you work in?",
        a: "Any US state. We can work with rural hospitals, clinics, state agencies and lead contractors wherever they are.",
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
        a: "Everyone who will work on your project is named in the statement of work before work begins. Patient data stays in US-region cloud accounts that you own, and we sign a business associate agreement before we handle it. Our security page has the details.",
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
    relatedWork: [
      { text: "scribecheck", href: scribecheck.href },
      { text: " (open source) and the FHIR interoperability toolkit (in development)" },
    ],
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
    ],
    help: [
      { label: "Data engineering and integration", href: "/services#data-engineering" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Ways to work with us", href: "/services#engagement" },
    ],
    relatedWork: [
      { text: "The FHIR interoperability toolkit (in development) and " },
      { text: "scribecheck", href: scribecheck.href },
      { text: " (open source)" },
    ],
    firstStep: "A scoped pilot",
    page: { href: "/for/health-tech-companies", label: "Help for health tech companies" },
  },
  {
    slug: "health-insurers",
    title: "Health insurers",
    description: "Health plans and managed care organizations.",
    problems: [
      "Prior authorization requests and claims documents handled by hand",
      "FHIR APIs required under CMS-0057 (compliance date: January 1, 2027)",
      "AI governance that state insurance regulators can review, such as under the NAIC model bulletin",
      "Member and provider data from many sources that doesn't match",
    ],
    help: [
      { label: "AI readiness and governance", href: "/services#ai-governance" },
      { label: "Workflow and document automation", href: "/services#document-automation" },
      { label: "Data engineering and integration", href: "/services#data-engineering" },
    ],
    relatedWork: [{ text: "The FHIR interoperability toolkit (in development)" }],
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
    relatedWork: [
      { text: "scribecheck", href: scribecheck.href },
      { text: ", open source and free to use" },
    ],
    firstStep: "The two-week assessment",
    page: { href: "/rural-health", label: "Help for rural hospitals and clinics" },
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
    title: "Ongoing work with your team",
    text: "We work inside your team and tools, for as long as the work needs.",
  },
];

// Shown on /security, the one page that sets out how we handle client data.
// Other pages link there instead of repeating it. Each entry was confirmed by
// the owner in December 2026: change it here if it stops being true.
export const securityPractices = [
  {
    title: "Where data is kept",
    text: "All client data, including protected health information (PHI), stays in US-region cloud accounts that the client owns. We work inside those accounts.",
  },
  {
    title: "Agreements",
    text: "We sign a non-disclosure agreement (NDA) before you share details, and a business associate agreement (BAA) before we handle PHI.",
  },
  {
    title: "Who has access",
    text: "Everyone who will have access to client data is named in the statement of work before work begins. Access is limited to what the work needs and removed when it ends.",
  },
  {
    title: "Code and data ownership",
    text: "The client owns the code and data.",
  },
  {
    title: "AI models",
    text: "Client data is not used to train third-party models.",
  },
  {
    title: "Certifications",
    text: "We don't hold SOC 2 or other certifications yet.",
  },
];

// How we describe the team everywhere. Don't state a headcount or name team
// members.
export const teamStatement =
  "Nasken is a founder-led firm. For larger projects we add vetted engineers, named in the statement of work before work starts.";

export const founder = {
  name: "Sandesh Gubbi Virupaksha",
  // The name on LinkedIn, and the one shown on /about.
  shortName: "Sandesh GV",
  role: "founder and CEO",
  // Used under every guide.
  byline: "Sandesh Gubbi Virupaksha, founder, Nasken Inc., IEEE Senior Member",
  linkedin: "https://www.linkedin.com/in/sandeshgv/",
  // Why this work, in the founder's own words. Empty is not shown.
  why: "",
  // Path to a photo in /public, e.g. "/founder.jpg". Empty is not shown.
  photo: "",
};

// Add `href` when there is a public page that proves the credential.
export const credentials: { text: string; href?: string }[] = [
  { text: "13+ years of software engineering at Bosch, Oracle and Meta" },
  { text: "IEEE Senior Member" },
  { text: "Member of the HIMSS digital transformation committee" },
  { text: "MS in Engineering, UMass Amherst" },
];

// Small projects, all live and in daily use. No client names or locations.
// The optional details are shown only once they are filled in.
export type Project = {
  title: string;
  problem?: string;
  built?: string;
  stack?: string;
  duration?: string;
};

export const projects: Project[] = [
  { title: "A website system for a clinic" },
  { title: "An AI-assisted mail-handling workflow for an office operator" },
  { title: "An internal attendance app" },
];

// What we do, in one line each, for /government and the capability statement.
export const competencies = [
  "AI readiness and governance: an inventory of AI uses, risk ratings, policies and review steps",
  "Workflow and document automation, with a person reviewing anything consequential",
  "FHIR and HL7 v2 interfaces, mapping and testing",
  "Converting legacy spreadsheet and CSV data to FHIR, with a data-quality report",
  "Testing AI tools, including error rates measured on your own cases",
  "Software built to WCAG 2.1 AA",
];

export const differentiators = [
  "Founder-led, with vetted engineers added for larger projects",
  "Everyone who will work on the project is named in the statement of work",
  "The client owns the code and data",
  "Client data stays in US-region cloud accounts that the client owns",
  "Two-week, fixed-fee assessment before any larger commitment",
];

// The registrations and codes a contracting officer looks for.
export const registrations = [
  { label: "Legal entity", value: `${company.legalName}, ${company.incorporation}` },
  { label: "Registered in", value: company.registeredIn },
  { label: "SAM.gov", value: company.sam },
  { label: "UEI", value: company.uei },
  { label: "CAGE", value: company.cage },
  { label: "NAICS", value: company.naics.join(", ") },
  { label: "COMMBUYS", value: company.commbuys },
  { label: "SBPP", value: company.sbpp },
  { label: "Based in", value: company.base },
  { label: "Contract role", value: company.contracting },
];

// Programs that have accepted Nasken, under their own names. Anthropic and
// Google Cloud are platforms we build on, never partners.
export const partnerPrograms = [
  "AWS Partner Network",
  "Microsoft AI Cloud Partner Program",
  "OpenAI Partner Network",
];

// The strip under the home page hero. Plain text only: no logos or badges.
// Platforms are ones we have delivered work on. Google Cloud and Anthropic
// stay under `platforms`: they are not partners.
export const modelProviders = ["OpenAI", "Anthropic"];

export const techStrip: { label: string; items: string[] }[] = [
  { label: "Partner programs", items: partnerPrograms },
  {
    label: "Platforms we build on",
    items: ["AWS", "Microsoft Azure", "Google Cloud", ...modelProviders],
  },
];

// Each value links to the practice that shows it.
export const aboutValues = [
  {
    title: "Say what's true",
    text: "We label our tools by their real status, such as early demo or pre-alpha.",
    link: { href: "/projects", label: "See the labels on our tools" },
  },
  {
    title: "Primary sources",
    text: "Our guides link to the rules, laws and studies they rely on.",
    link: { href: "/resources", label: "Read the guides" },
  },
  {
    title: "Prove it small first",
    text: "Work usually starts with a two-week assessment, before any larger commitment.",
    link: { href: "/assessment", label: "About the assessment" },
  },
  {
    title: "The client owns the code and data",
    text: "We work in your cloud account, so both are yours from the start.",
    link: { href: "/security", label: "Security and data" },
  },
];

// Shown on /services and the /for pages. Two or three true sentences each.
export const agencyQuestions = [
  {
    q: "How do you handle PHI?",
    a: "We sign a business associate agreement before we handle any. PHI stays in US-region cloud accounts that you own, and everyone with access is named in the statement of work.",
  },
  {
    q: "Who will do the work?",
    a: teamStatement,
  },
  {
    q: "Who owns the code and data at the end?",
    a: "You do. We work in your own cloud account, so the code and data are already there when the project ends.",
  },
  {
    q: "How do you price?",
    a: "The two-week assessment is a fixed fee agreed before work starts. After that, each phase has its own fixed fee, agreed once the scope is clear.",
  },
  {
    q: "How do you meet accessibility requirements?",
    a: "Software we deliver is built to the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.",
  },
  {
    q: "Which standards do you work with?",
    a: "FHIR and HL7 v2 for health data, and WCAG 2.1 AA for accessibility.",
  },
  {
    q: "Can you work as a subcontractor?",
    a: "Yes. We work as a prime contractor, a subcontractor or a teaming partner.",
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

// Everything listed on /resources. Real, published items only.
//
// `published` never changes. Update `lastReviewed` only after rechecking the
// item and its sources. A guide also needs its own page under app/resources/,
// built from the pieces in components/guide.tsx.
export type ResourceType = "guide" | "template" | "tool";
export type ResourceAudience =
  | "clinics"
  | "insurers"
  | "health-tech"
  | "rural"
  | "state-agencies";

export type Resource = {
  type: ResourceType;
  title: string;
  description: string;
  href: string;
  audiences: ResourceAudience[];
  // ISO dates, e.g. "2027-01-15".
  published: string;
  lastReviewed: string;
  author: string;
  featured: boolean;
  // Shown beside the type, e.g. "Pre-alpha".
  status?: string;
};

export const typeLabels: Record<ResourceType, { one: string; many: string }> = {
  guide: { one: "Guide", many: "Guides" },
  template: { one: "Template", many: "Templates" },
  tool: { one: "Tool", many: "Tools" },
};

export const audienceLabels: Record<ResourceAudience, string> = {
  clinics: "Clinics and hospitals",
  insurers: "Health insurers",
  "health-tech": "Health tech",
  rural: "Rural",
  "state-agencies": "State agencies",
};

export const resources: Resource[] = [
  {
    type: "guide",
    title: "CMS-0057-F deadlines by plan type",
    description:
      "When the federal prior authorization rule applies to each type of plan, and what the four APIs must do.",
    href: "/resources/cms-0057-f-deadlines",
    audiences: ["insurers", "state-agencies"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: true,
  },
  {
    type: "guide",
    title: "How to check AI scribe notes for errors",
    description:
      "Which errors to look for, how to review a sample of notes and how many to check.",
    href: "/resources/ai-scribe-note-check",
    audiences: ["clinics", "health-tech", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-31",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "21 questions to ask a healthcare AI vendor",
    description:
      "What to ask before you buy, what a good answer looks like and which answers to be careful of.",
    href: "/resources/ai-vendor-questions",
    audiences: ["clinics", "insurers", "health-tech"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "AI inventory template for Massachusetts health insurers",
    description:
      "What the Division of Insurance can ask about your AI, and what to record for each use.",
    href: "/resources/ai-inventory-template",
    audiences: ["insurers"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "Can a health insurer use AI to deny care?",
    description:
      "What Massachusetts and Medicare say about who makes the decision.",
    href: "/resources/ai-coverage-denials",
    audiences: ["insurers"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "Do patients have to agree to an AI scribe? Rules for every state",
    description:
      "What each state's recording law says, in person and by phone or video, and the new laws on AI note-taking.",
    href: "/resources/ai-scribe-patient-consent-by-state",
    audiences: ["clinics", "health-tech", "rural"],
    published: "2027-01-01",
    lastReviewed: "2027-01-01",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "Do patients have to agree to an AI scribe in Massachusetts?",
    description:
      "What the state recording law says, and words staff can use.",
    href: "/resources/ai-scribe-patient-consent-massachusetts",
    audiences: ["clinics"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "tool",
    title: "scribecheck",
    description:
      "Checks AI-written clinical notes against the consultation transcript and flags omissions, changed facts and unsupported statements. Open source.",
    href: scribecheck.github,
    audiences: ["clinics", "health-tech", "rural"],
    published: "2026-11-08",
    lastReviewed: "2026-12-31",
    author: founder.name,
    featured: false,
    status: scribecheck.statuses[1],
  },
  {
    type: "guide",
    title: "Can clinic staff use ChatGPT with patient information?",
    description:
      "Which accounts are allowed, and what to do if it has already happened.",
    href: "/resources/chatgpt-patient-information",
    audiences: ["clinics", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-28",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "How do I choose a healthcare AI consultant?",
    description:
      "Eight questions to ask before you hire one, and the warning signs.",
    href: "/resources/choose-healthcare-ai-consultant",
    audiences: ["clinics", "insurers", "health-tech", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "What should a clinic's AI policy say?",
    description:
      "Eight short sections, with example wording for each.",
    href: "/resources/clinic-ai-policy",
    audiences: ["clinics", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "guide",
    title: "How to plan an AI pilot in healthcare",
    description:
      "Pick a small job, set goals, work out honest savings, then expand or stop.",
    href: "/resources/ai-pilot-plan",
    audiences: ["clinics", "insurers", "health-tech"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "CMS-0057-F readiness checklist",
    description:
      "Pick your plan type to see your dates and which of the 25 items apply.",
    href: "/templates/cms-0057-f-readiness-checklist.xlsx",
    audiences: ["insurers", "state-agencies"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "AI vendor scorecard",
    description:
      "All 21 questions, with a side-by-side comparison of up to three tools.",
    href: "/templates/ai-vendor-scorecard.xlsx",
    audiences: ["clinics", "insurers", "health-tech"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "AI pilot planner",
    description:
      "Goals, savings, a weekly log and a go or stop suggestion.",
    href: "/templates/ai-pilot-planner.xlsx",
    audiences: ["clinics", "insurers", "health-tech"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "Scribe note review sheet",
    description:
      "Record errors note by note, and the sheet works out the rates.",
    href: "/templates/ai-scribe-note-review-sheet.xlsx",
    audiences: ["clinics", "health-tech", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "AI inventory template",
    description:
      "One list of the AI you use and its risks, mapped to Massachusetts Bulletin 2024-10.",
    href: "/templates/ai-inventory-template-massachusetts-health-insurers.xlsx",
    audiences: ["insurers"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
  {
    type: "template",
    title: "Clinic AI policy",
    description:
      "A two-page Word policy to fill in.",
    href: "/templates/ai-policy-template-for-clinics.docx",
    audiences: ["clinics", "rural"],
    published: "2026-12-25",
    lastReviewed: "2026-12-25",
    author: founder.name,
    featured: false,
  },
];

export const articles = resources.filter((r) => r.href.startsWith("/resources/"));

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

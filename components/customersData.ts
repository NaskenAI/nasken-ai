// Pages for each type of customer, served at /for/<slug>.
//
// Rules for this file:
// - Healthcare organizations and health insurers only.
// - Describe work we can do and how it starts. No clients, results or metrics
//   that are not documented, and no durations beyond those in siteData.ts.

export type Customer = {
  slug: string;
  // Browser tab and search result: under about 60 characters.
  metaTitle: string;
  // Under about 155 characters.
  metaDescription: string;
  // Used in links, e.g. "More for health insurers".
  name: string;
  title: string;
  intro: string;
  signs: string[];
  projects: {
    title: string;
    text: string;
    youGet: string[];
    link?: { href: string; label: string };
  }[];
  faqs: { q: string; a: string }[];
  reading: { href: string; label: string }[];
  // Free templates from /resources, shown in this order.
  tools: Tool[];
};

export type Tool = { title: string; text: string; href: string };

const tools = {
  policy: {
    title: "AI policy template",
    text: "A two-page Word policy to fill in.",
    href: "/resources/clinic-ai-policy",
  },
  vendor: {
    title: "AI vendor scorecard",
    text: "21 questions, and a side-by-side comparison.",
    href: "/resources/ai-vendor-questions",
  },
  pilot: {
    title: "AI pilot planner",
    text: "Goals, savings, and a go or stop decision.",
    href: "/resources/ai-pilot-plan",
  },
  scribe: {
    title: "Scribe note review sheet",
    text: "Measure how often AI notes have errors.",
    href: "/resources/ai-scribe-note-check",
  },
  inventory: {
    title: "AI inventory template",
    text: "One list of the AI you use, with its risks.",
    href: "/resources/ai-inventory-template",
  },
  cms: {
    title: "CMS-0057-F checklist",
    text: "Your dates and what must be ready.",
    href: "/resources/cms-0057-f-deadlines",
  },
} satisfies Record<string, Tool>;

export const customers: Customer[] = [
  {
    slug: "health-insurers",
    metaTitle: "AI Consulting for Health Insurers — Nasken AI",
    metaDescription:
      "Help for health plans with prior authorization APIs, AI records for regulators, and manual work in claims and prior authorization. Based in Boston.",
    name: "health insurers",
    title: "AI consulting for health insurers",
    intro:
      "We help health plans get their prior authorization APIs ready, keep a clear record of the AI they use, and cut manual work in claims and prior authorization.",
    signs: [
      "Your CMS-0057-F APIs are built but not fully tested, or not built yet.",
      "A regulator or your board asks which AI you use, and there is no single list.",
      "Staff still type details from prior authorization requests or claims into another system.",
      "Member or provider data from different systems doesn't match.",
    ],
    projects: [
      {
        title: "Check your prior authorization APIs",
        text: "We compare your APIs and the data behind them with what the federal rule asks for, using made-up members to test them.",
        youGet: [
          "A list of gaps, ranked by how serious they are",
          "Test cases your team can run again",
          "A plan to close the gaps",
        ],
        link: { href: "/resources/cms-0057-f-deadlines", label: "Your dates and a free checklist" },
      },
      {
        title: "Build your AI inventory",
        text: "We list each AI use with you: what it does, who checks it, and what could go wrong. For Massachusetts, we match it to Bulletin 2024-10.",
        youGet: [
          "One list of every AI use, with its risk",
          "The review steps and records each one needs",
          "A policy your teams can follow",
        ],
        link: { href: "/resources/ai-inventory-template", label: "Free inventory template" },
      },
      {
        title: "Pilot one document workflow",
        text: "Pick one kind of request or claims document. AI reads it and fills in the details, and a person checks anything it isn't sure about.",
        youGet: [
          "A working pilot in your own cloud in 4–6 weeks",
          "Accuracy measured on your own documents",
          "A guide so your team can run it",
        ],
      },
    ],
    faqs: [
      {
        q: "Can AI decide to deny a request?",
        a: "We don't build it that way. AI can sort, read and draft, but a qualified person makes the decision to deny.",
      },
      {
        q: "Will you certify that we comply?",
        a: "No. We help you prepare and keep good records. Your legal and compliance teams decide whether you meet the rules.",
      },
      {
        q: "Do you only work in Massachusetts?",
        a: "No. We are based in Boston and know the Massachusetts rules best, but we can work with health plans in other states too.",
      },
    ],
    reading: [
      { href: "/resources/ai-coverage-denials", label: "Can a health insurer use AI to deny care?" },
      { href: "/resources/cms-0057-f-deadlines", label: "CMS-0057-F deadlines by plan type" },
      { href: "/resources/what-is-fhir", label: "What is FHIR?" },
    ],
    tools: [tools.inventory, tools.cms, tools.vendor, tools.pilot],
  },
  {
    slug: "clinics-and-hospitals",
    metaTitle: "AI Consulting for Clinics and Hospitals — Nasken AI",
    metaDescription:
      "Help for clinics and hospitals with AI rules for staff, testing an AI scribe, and moving data between health record systems. Based in Boston.",
    name: "clinics and hospitals",
    title: "AI consulting for clinics and hospitals",
    intro:
      "We help clinics and hospitals decide which AI tools to use, check that they work, and stop staff typing the same information twice.",
    signs: [
      "Staff already use AI tools, and nobody has set the rules.",
      "You use an AI scribe, or are about to, and don't know how often its notes are wrong.",
      "People copy the same details from one system into another.",
      "You are changing systems, and years of patient data have to come with you.",
    ],
    projects: [
      {
        title: "Set AI rules staff will follow",
        text: "We find out which AI tools people use now, decide with you which can stay, and write a short policy in plain words.",
        youGet: [
          "A list of approved tools, and what can go into each",
          "A one or two page policy",
          "A session with your staff",
        ],
        link: { href: "/resources/clinic-ai-policy", label: "What the policy should say" },
      },
      {
        title: "Test your AI scribe",
        text: "We help you review a random sample of its notes against what was said, with your clinicians judging how serious each error is.",
        youGet: [
          "How often notes have errors, and which kinds",
          "What to fix, and what to raise with the vendor",
          "A review your team can repeat",
        ],
        link: { href: "/resources/ai-scribe-note-check", label: "How the review works" },
      },
      {
        title: "Move or connect your data",
        text: "We move records out of an old system, or connect two systems so details are typed once. We check the data before and after.",
        youGet: [
          "Data in a standard format, such as FHIR",
          "A report of what was missing or wrong",
          "Documents your IT team can work from",
        ],
      },
    ],
    faqs: [
      {
        q: "Will you see patient information?",
        a: "Only when the work needs it, inside your own systems, and after we sign a business associate agreement.",
      },
      {
        q: "We are a small practice. Is this for us?",
        a: "It can be. Start with our free guides and templates. If you still need help, we can agree one small project.",
      },
      {
        q: "Will you replace our IT company?",
        a: "No. We work alongside them on the AI and data parts.",
      },
    ],
    reading: [
      { href: "/resources/chatgpt-patient-information", label: "Can staff use ChatGPT with patient information?" },
      {
        href: "/resources/ai-scribe-patient-consent-massachusetts",
        label: "Do patients have to agree to an AI scribe?",
      },
      { href: "/resources/clinic-ai-policy", label: "What should a clinic's AI policy say?" },
    ],
    tools: [tools.policy, tools.scribe, tools.vendor, tools.pilot],
  },
  {
    slug: "health-tech-companies",
    metaTitle: "FHIR and AI Engineers for Health Tech — Nasken AI",
    metaDescription:
      "Senior engineers for health tech companies: health record integrations, AI testing before launch, and help while you hire. Based in Boston.",
    name: "health tech companies",
    title: "FHIR and AI engineers for health tech companies",
    intro:
      "We help health tech companies connect to health record systems, test AI features before customers see them, and keep building while they hire.",
    signs: [
      "A customer wants you to connect to their health record system, and nobody on the team has done it.",
      "You are about to launch an AI feature and can't say how often it is wrong.",
      "Getting each new customer's old data in takes too long.",
      "You have just raised money and need experienced engineers before you can hire them.",
    ],
    projects: [
      {
        title: "Build an integration",
        text: "We connect your product to a health record system or health plan over FHIR or HL7, starting with test data.",
        youGet: [
          "A documented, tested connection",
          "The mapping between their data and yours",
          "Checks that catch bad data early",
        ],
        link: { href: "/resources/what-is-fhir", label: "What is FHIR?" },
      },
      {
        title: "Test an AI feature before launch",
        text: "We build a test set from your real use cases, agree with you what counts as an error, and measure the feature against it.",
        youGet: [
          "Error rates you can show customers",
          "A pass mark for release",
          "Tests that run again after every change",
        ],
      },
      {
        title: "Add senior engineers",
        text: "Experienced engineers join your team and use your tools and process, for as long as the work needs them.",
        youGet: [
          "People who have built production software",
          "Work in your own repository",
          "A proper handover when they leave",
        ],
      },
    ],
    faqs: [
      {
        q: "Who owns the code?",
        a: "You do. We work in your own repository and cloud account.",
      },
      {
        q: "Do you need real patient data?",
        a: "Not to start. We use made-up or test data for as long as we can, and sign a business associate agreement before touching real data.",
      },
      {
        q: "Can we start small?",
        a: "Yes. Most companies should start with one integration or one feature, with a price agreed in advance.",
      },
    ],
    reading: [
      { href: "/resources/what-is-fhir", label: "What is FHIR?" },
      { href: "/resources/ai-scribe-note-check", label: "How to check AI scribe notes for errors" },
      {
        href: "/resources/choose-healthcare-ai-consultant",
        label: "How do I choose a healthcare AI consultant?",
      },
    ],
    tools: [
      tools.pilot,
      tools.scribe,
      { ...tools.vendor, text: "See the 21 questions your buyers may ask you." },
    ],
  },
  {
    slug: "rural-health",
    metaTitle: "AI and Data Help for Rural Hospitals — Nasken AI",
    metaDescription:
      "AI and data help scoped for small rural hospitals and clinics: choosing one useful project, sharing data with partners, and cutting paperwork.",
    name: "rural hospitals and clinics",
    title: "AI and data help for rural hospitals and clinics",
    intro:
      "Small teams run the same systems as large hospitals. We help you pick one problem worth solving, and price the work to fit your size.",
    signs: [
      "One or two people look after all of your IT.",
      "Patient records don't reach the partner hospital or clinic in time.",
      "Clinicians and front-desk staff lose hours to paperwork.",
      "You have funding with a deadline, and need a project you can finish and report on.",
    ],
    projects: [
      {
        title: "Pick one project worth doing",
        text: "We look at your systems, data and staff time, and rank a short list of projects by what they would save and what they would take.",
        youGet: [
          "A ranked list in plain words",
          "What each project needs from your team",
          "Measures you can report to a funder",
        ],
        link: { href: "/assessment", label: "About the assessment" },
      },
      {
        title: "Share records with a partner",
        text: "We connect your system with a partner hospital, clinic or lab, or move data from a system you are leaving.",
        youGet: [
          "Records that arrive without re-typing",
          "A report on data that is missing or wrong",
          "Notes simple enough for a small IT team",
        ],
      },
      {
        title: "Cut one kind of paperwork",
        text: "We take one form, fax or document type and let AI fill in the details, with a member of staff checking its work.",
        youGet: [
          "A small working pilot",
          "Time saved, measured with your staff",
          "Simple rules for using it safely",
        ],
      },
    ],
    faqs: [
      {
        q: "What does it cost?",
        a: "We scope and price the work for small teams, and agree the price before we start. Tell us your budget and we will say honestly what it can cover.",
      },
      {
        q: "Can state rural health funding pay for it?",
        a: "It may, depending on your state's plan and the terms of the money. We can work under state Rural Health Transformation Program plans. Check with your state program first.",
      },
      {
        q: "What can we use for free?",
        a: "All of our guides and templates. You don't have to talk to us to use them.",
      },
    ],
    reading: [
      { href: "/about#rural-healthcare", label: "Our commitment to rural healthcare" },
      { href: "/resources/clinic-ai-policy", label: "What should a clinic's AI policy say?" },
      { href: "/resources/ai-scribe-note-check", label: "How to check AI scribe notes for errors" },
    ],
    tools: [tools.policy, tools.vendor, tools.pilot, tools.scribe],
  },
];

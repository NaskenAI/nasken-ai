// The projects Nasken is building: the menu, /projects, /projects/[slug] and
// the home page section all read from here. (`projects` in siteData.ts is
// different: that is finished client work.)
//
// Rules for this file:
// - Say what's true. "You can try" is only for what works on the page or in
//   public code. For the rest, write "designed to" or "will".
// - "Early demo" needs a working demo with passing tests. "Working prototype"
//   needs code that runs today. Never call a project here "planned".
// - Never name or link to a private repository.
// - No results, accuracy figures, users, clients or dates.

export type ProjectStatus =
  | "Working prototype"
  | "Early demo"
  | "In development"
  | "Pre-alpha"
  | "Open source";

export type Source = { label: string; href: string };

// A cell can span several columns.
export type ProjectCell = string | { text: string; span: number };

export type ProjectTable = {
  title: string;
  intro?: string;
  head: string[];
  rows: ProjectCell[][];
  sources?: Source[];
};

export type ProjectGroup = "check" | "payer";

export type BuildProject = {
  slug: string;
  name: string;
  // false leaves the project out of the menu, the hub, the sitemap and the
  // routes. Publish one only once its page, and its demo if it has one, work.
  published: boolean;
  // Shown on the home page.
  onHome: boolean;
  group: ProjectGroup;
  statuses: ProjectStatus[];
  // Whether there is something to try now, on the page or in public code.
  canTry: boolean;
  metaTitle: string;
  metaDescription: string;
  menuLine: string;
  audience: string;
  title: string;
  intro: string;
  button: { label: string; href: string };
  // Which demo in components/demos/ to show, if any.
  demo?: { id: "policy" | "scorecard" | "metrics"; title: string };
  problem: { text: string; sources?: Source[] };
  // One or two lists under "what it does".
  does: { title: string; items: string[] }[];
  how: string[];
  tables: ProjectTable[];
  // Commands to copy, with what they need.
  commands?: { title: string; intro: string; code: string };
  wont: string[];
  proof: string;
  stands: { label: "Done" | "Now" | "Next"; text: string }[];
  faqs: { q: string; a: string; link?: { label: string; href: string } }[];
  help?: { title: string; text: string };
  related: string[];
  guide?: { label: string; href: string };
};

// scribecheck is also named on other pages. They read its status and address
// from here, so they can't disagree with its own page.
export const scribecheck = {
  name: "scribecheck",
  statuses: ["Open source", "Pre-alpha"] as ProjectStatus[],
  statusText: "Open source, pre-alpha",
  href: "/projects/scribecheck",
  github: "https://github.com/NaskenApps/scribecheck",
};

export const projectGroups: { id: ProjectGroup; title: string }[] = [
  { id: "check", title: "Check AI's work" },
  { id: "payer", title: "Prior authorization and payer data" },
];

export const projectsMenu = {
  title: "What we're building",
  text: "Tools for healthcare AI and payer data, each labeled by its real status.",
};

// Shown on /projects for the statuses in use.
export const statusMeanings: { status: ProjectStatus; text: string }[] = [
  {
    status: "Working prototype",
    text: "the main parts run today on made-up data. It isn't ready for real use yet.",
  },
  {
    status: "Early demo",
    text: "a small working example is on the page. We're still designing the full tool.",
  },
  {
    status: "In development",
    text: "we're building the full tool now. There's nothing to try yet.",
  },
  { status: "Pre-alpha", text: "you can run it, but it isn't ready to rely on." },
  { status: "Open source", text: "the code is public and free to use." },
];

export const howWeBuild = [
  {
    title: "AI finds, code decides.",
    text: "Where a rule can be written down, ordinary code applies it.",
  },
  {
    title: "Every answer shows its source.",
    text: "If we can't point to it, we don't claim it.",
  },
  {
    title: "A person makes the call.",
    text: "None of these tools recommends a denial.",
  },
  {
    title: "Made-up data only.",
    text: "We don't use real patient data to build or test them.",
  },
];

const cpapPolicy: Source = {
  label: "Medicare policy L33718",
  href: "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?lcdid=33718",
};
const finalRule: Source = {
  label: "CMS: Interoperability and Prior Authorization Final Rule",
  href: "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f",
};
const metricsTemplate: Source = {
  label: "CMS: metrics reporting template",
  href: "https://www.cms.gov/prior-authorization-metrics-reporting-overview-template",
};

const allProjects: BuildProject[] = [
  {
    slug: "scribecheck",
    name: scribecheck.name,
    published: true,
    onHome: true,
    group: "check",
    statuses: scribecheck.statuses,
    canTry: true,
    metaTitle: "scribecheck: AI Scribe Note Checker — Nasken",
    metaDescription:
      "scribecheck compares an AI-written clinical note with the visit transcript and flags what's missing, changed or unsupported. Open source, pre-alpha.",
    menuLine: "Checks AI notes against the visit",
    audience: "AI scribe vendors, hospital AI teams and researchers",
    title: "Check an AI-written note against what was actually said",
    intro:
      "scribecheck compares a clinical note with the transcript of the visit. It flags what was left out, changed or added, and quotes the passage behind each flag.",
    button: { label: "View on GitHub", href: scribecheck.github },
    problem: {
      text: "AI scribes can leave things out or change them, and the note still reads well. That makes mistakes easy to miss. Teams testing a scribe need a repeatable way to find them.",
    },
    does: [
      {
        title: "What it does",
        items: [
          "Finds statements in the visit that are missing from the note",
          'Finds changed facts, such as a dose, a side or a "no" that became a "yes"',
          "Finds statements in the note that nothing in the visit supports",
          "Shows the exact words behind every flag",
        ],
      },
    ],
    how: [
      "Give it the transcript and the note.",
      "It runs on your computer. Rules mode needs no AI model and makes no network calls.",
      "Full mode adds an AI model that you choose and connect. This mode is still being finished.",
      "Code checks whether each quote appears in the text, and marks any flag where it doesn't.",
    ],
    tables: [
      {
        title: "Two ways to run it",
        head: ["", "Rules mode", "Full mode"],
        rows: [
          ["AI model", "None", "One you choose and connect"],
          ["Network", "None", "Only to the model you connect"],
          [
            "What it checks",
            "Medicines, doses, how often they're taken, allergies, sides and whether a symptom was denied. For phone and video visits, exam findings too",
            "All of that, plus other facts left out, changed or unsupported",
          ],
          ["Status", "Works now. Its findings are warnings", "Being finished"],
          ["Good for", "A quick first look", "A deeper check for things left out"],
        ],
      },
    ],
    commands: {
      title: "Try it on your computer",
      intro: "Needs Python 3.11 or later.",
      code: `git clone https://github.com/NaskenApps/scribecheck.git
cd scribecheck
python -m pip install -e .
scribecheck demo`,
    },
    wont: [
      "Tell you whether the transcript itself is right",
      "Sign off a real patient's note",
      "Work in languages other than English, for now",
    ],
    proof:
      "We're testing it on a public benchmark, with part of the data locked away until the final run. We'll publish the result, good or bad.",
    stands: [
      { label: "Done", text: "Rules mode and a demo you can run offline" },
      { label: "Now", text: "Full mode and the final evaluation" },
      { label: "Next", text: "A first full release" },
    ],
    faqs: [
      {
        q: "Can I use it today?",
        a: "You can try it on made-up examples. It isn't ready to rely on.",
      },
      {
        q: "Does my data leave my computer?",
        a: "Not in rules mode. In full mode, text goes only to the AI model you connect.",
      },
      { q: "What does it cost?", a: "Nothing. It's open source under the Apache 2.0 license." },
    ],
    related: ["evidence-checker", "policy-to-rules"],
    guide: {
      label: "How to check AI scribe notes for errors",
      href: "/resources/ai-scribe-note-check",
    },
  },
  {
    slug: "evidence-checker",
    name: "Evidence checker",
    published: true,
    onHome: true,
    group: "check",
    statuses: ["In development"],
    canTry: false,
    metaTitle: "Evidence Checker for Prior Authorization — Nasken",
    metaDescription:
      "A tool in development that checks whether a medical packet supports each coverage criterion and shows the exact page. A person makes every decision.",
    menuLine: "Finds the proof in a packet and shows where",
    audience:
      "Utilization review teams, equipment suppliers and teams testing AI for this work",
    title: "Find the proof in a medical packet, and see exactly where it is",
    intro:
      "The evidence checker will read a packet of notes, test results and forms, and look for proof of each coverage criterion. It will show the page and the words, and send anything unclear to a person.",
    button: {
      label: "Email us about this project",
      href: "mailto:info@nasken.ai?subject=Evidence%20checker",
    },
    problem: {
      text: "Checking a packet by hand is slow, and the proof may sit on one line of a faxed page. AI can read faster, but it can also say a criterion is met when it isn't. In a preliminary report on its WISeR program, CMS audited 344 approvals from January to March 2026 and found that half, weighted by volume, didn't meet Medicare coverage criteria. The report doesn't say how many of those involved AI. The audit covered four services, and none was the one we're starting with.",
      sources: [
        {
          label: "CMS: WISeR six-month report",
          href: "https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report",
        },
      ],
    },
    does: [
      {
        title: "What it will do",
        items: [
          "Read packets with many documents, including scanned and faxed pages",
          "Show the page and the exact words behind each finding",
          "Point out missing pages, conflicting dates and another patient's page",
          "Come with a scoring kit that can test other tools on the same cases",
        ],
      },
    ],
    how: [
      "It reads every page, including faxes.",
      "AI finds the facts and quotes them. It doesn't decide anything.",
      "Code checks each quote against the page, then applies the written policy.",
      "A person reviews the result.",
    ],
    tables: [
      {
        title: "What it checks first",
        intro:
          "We're starting with Medicare's coverage policy for CPAP devices, which treat sleep apnea.",
        head: ["Stage", "What the packet needs to show"],
        rows: [
          ["First request", "An in-person evaluation for sleep apnea, before the sleep test"],
          ["First request", "A sleep history and exam"],
          ["First request", "A type of sleep test the policy covers"],
          ["First request", "The test was ordered by the treating practitioner"],
          ["First request", "The result meets one of the policy's two thresholds"],
          ["First request", "For the lower threshold, a qualifying symptom or condition"],
          ["First request", "The patient or caregiver was shown how to use the device"],
          ["Follow-up", "A visit from the 31st to the 91st day after starting therapy"],
          ["Follow-up", "The visit notes that symptoms improved"],
          ["Follow-up", "The practitioner reviewed the device's usage data"],
          ["Follow-up", "Use of 4 or more hours a night on 70% of nights in a 30-day stretch"],
        ],
        sources: [cpapPolicy],
      },
      {
        title: "Traps we test for",
        head: ["Trap", "Why it matters"],
        rows: [
          [
            "A score of 14.6",
            'The policy covers "5 to 14" and "15 or more". This fits neither, so a person decides',
          ],
          [
            '"Denies daytime sleepiness"',
            "The words are there, but they mean the opposite",
          ],
          ["Another patient's page", "It happens with faxes, and it can look like proof"],
          ["A supplier's own form", "It doesn't replace the medical record"],
          ["Two different dates", "The tool shows both. It doesn't pick one"],
          [
            "Hidden instructions in a document",
            "Text in a packet must never change how the tool behaves",
          ],
        ],
      },
    ],
    wont: [
      "Recommend a denial",
      "Diagnose or suggest treatment",
      "Hide what it couldn't read",
    ],
    proof:
      "The number that matters most is how often it says proof exists when it doesn't. We'll measure it on 100 made-up packets written by someone outside the project, most with at least one missing piece. Two people, at least one a clinician, will check the labels on at least 30 of them. We'll publish the result, good or bad.",
    stands: [
      { label: "Done", text: "The design and the test plan" },
      { label: "Now", text: "The coverage rules and the scoring kit" },
      { label: "Next", text: "Reading scanned packets" },
    ],
    faqs: [
      {
        q: "Will it approve or deny requests?",
        a: "No. It shows what's in the packet. A person decides.",
      },
      {
        q: "Why start with CPAP?",
        a: "The policy is public, and the proof is a mix of numbers, dates and written notes. That makes it a fair test.",
      },
      {
        q: "Can we test our own AI with the scoring kit?",
        a: "That's the plan. Email us if you'd like to try it early.",
      },
    ],
    help: {
      title: "Are you a clinician or a utilization review nurse?",
      text: "We need people to review made-up packets and tell us where we're wrong.",
    },
    related: ["policy-to-rules", "scribecheck"],
  },
  {
    slug: "policy-to-rules",
    name: "Policy to rules",
    published: true,
    onHome: true,
    group: "payer",
    statuses: ["Early demo"],
    canTry: true,
    metaTitle: "Policy to Rules for Prior Authorization — Nasken",
    metaDescription:
      "Turn a written coverage policy into exact rules, test each one at its edges, and trace it to the sentence it came from. Try two rules on the page.",
    menuLine: "Turns a written policy into rules you can test",
    audience: "Health insurers and the vendors who run their prior authorization",
    title: "Turn a written policy into rules you can test",
    intro:
      "Coverage policies are written for people. Software needs exact rules. We turn one into the other, keep the link between them, and test the result. Try two real rules below.",
    button: { label: "Try it", href: "#try" },
    demo: { id: "policy", title: "Try two rules from Medicare's CPAP policy" },
    problem: {
      text: "When a policy becomes software, small details get lost: a date range is off by a day, or a case the policy never covered gets a silent answer. Someone finds out only when a request goes wrong.",
    },
    does: [
      {
        title: "What you can try now",
        items: [
          "Two rules from Medicare's CPAP policy, running on this page",
          "15 edge tests, including two gaps in the policy itself",
        ],
      },
      {
        title: "What the full tool is designed to do",
        items: [
          "Break a policy into single, checkable criteria",
          "Draft the form and the rules with AI, for a named reviewer to approve",
          "Link every rule to the sentence it came from, and list what the policy leaves unclear",
          "Show what changes when the policy is updated",
          "Test rules in a system you already have",
        ],
      },
    ],
    how: [
      "Start from a public Medicare policy.",
      "AI drafts the criteria, the form and the rules. This happens before anything goes live.",
      "A reviewer approves each one, next to the policy text.",
      "Tests run every time the policy or a rule changes.",
    ],
    tables: [
      {
        title: "From policy to test",
        head: ["Policy, in our words", "Rule", "What the tests showed us"],
        rows: [
          [
            "The follow-up visit is from the 31st to the 91st day after starting therapy",
            "31 to 91 days",
            "You have to decide which day is day zero. We count from the start date",
          ],
          [
            "The sleep index is 15 or more, with at least 30 events",
            "Index and event count, both checked",
            "With fewer than 30 events, the test ran under two hours. A separate sentence covers that",
          ],
          [
            "The index is 5 to 14, with at least 10 events and a qualifying symptom or condition",
            "All three checked",
            "Nothing covers 14.1 to 14.9. A person has to decide",
          ],
        ],
        sources: [cpapPolicy],
      },
      {
        title: "Design choices",
        head: ["Choice", "What we've decided"],
        rows: [
          [
            "Policies",
            "CPAP devices first, then pneumatic compression devices. Both are public Medicare policies",
          ],
          [
            "Standards",
            "HL7 FHIR, and the Da Vinci guides CRD 2.2.1, DTR 2.2.0 and PAS 2.2.1. HHS adopted these versions from October 1, 2026",
          ],
          [
            "Who decides",
            "The rules can approve a request or send it to a person. Only a person can deny one",
          ],
          [
            "AI",
            "Drafts rules ahead of time. It never runs when a request is decided",
          ],
          ["Licensed criteria", "Left out. We use only what we have the right to publish"],
        ],
        sources: [
          {
            label: "ONC: adopted standards",
            href: "https://healthit.gov/resources/onc-finalizes-the-adoption-of-certain-health-it-standards-in-the-fy2027-cms-ipps-final-rule/",
          },
        ],
      },
    ],
    wont: [
      "Let AI make coverage decisions",
      "Deny a request",
      "Hide the parts of a policy that are unclear",
    ],
    proof:
      "Every rule has tests, and every test traces to the policy. We'll also report how many of AI's drafts the reviewer had to change.",
    stands: [
      { label: "Done", text: "The design, two working rules and their edge tests" },
      { label: "Next", text: "The rest of the CPAP policy" },
    ],
    faqs: [
      {
        q: "Can I use the demo for real requests?",
        a: "No. It shows how we turn policy text into rules.",
      },
      {
        q: "Will it work with our current system?",
        a: "That's the idea behind the test kit: run the tests against the rules you already have.",
      },
      {
        q: "Can it handle our own policies?",
        a: "We're starting with public ones. Talk to us about yours.",
      },
    ],
    related: ["evidence-checker", "prior-authorization-metrics"],
  },
  {
    slug: "payer-data-scorecard",
    name: "Payer data scorecard",
    published: true,
    onHome: false,
    group: "payer",
    statuses: ["Early demo"],
    canTry: true,
    metaTitle: "Payer Data Scorecard for Provider Access — Nasken",
    metaDescription:
      "Check the patient data health insurers send you. See what's missing, late, duplicated or broken. Try the checks on made-up data, on the page.",
    menuLine: "Takes in payer data and scores its quality",
    audience: "Provider groups, accountable care organizations and state programs",
    title: "Take in data from every insurer, and know how good it is",
    intro:
      "A federal rule requires many health insurers to share patient data with in-network providers, starting in 2027. The scorecard shows what's wrong with that data before you rely on it. Try six of its checks below.",
    button: { label: "Try it", href: "#try" },
    demo: { id: "scorecard", title: "Add a problem and see if the scorecard finds it" },
    problem: {
      text: "Under CMS's interoperability rule, covered insurers must make this data available from January 1, 2027. For Medicaid managed care and federal exchange plans, it's the first rating period or plan year that starts on or after that date. Patients can opt out. Each insurer may send the data differently: fields missing, records late, the same person listed twice.",
      sources: [
        finalRule,
        { label: "Our guide to the dates by plan type", href: "/resources/cms-0057-f-deadlines" },
      ],
    },
    does: [
      {
        title: "What you can try now",
        items: [
          "Six checks, running on made-up data from two insurers",
          "Add a problem and see whether the scorecard finds it",
        ],
      },
      {
        title: "What the full tool is designed to do",
        items: [
          "Collect data from more than one insurer",
          "Match it to your own patient list, and ask a person when it isn't sure",
          "Combine the records and keep track of where each one came from",
          "Score each insurer the same way, every time",
        ],
      },
    ],
    how: [
      "Send your patient list for matching.",
      "Download each insurer's data.",
      "Check it, combine it and keep the source of every record.",
      "Get a scorecard for each insurer.",
    ],
    tables: [
      {
        title: "What the scorecard checks",
        head: ["Check", "Why", "Where"],
        rows: [
          [
            "Required fields are filled in",
            "A record without a birth date is hard to match safely",
            "In the demo",
          ],
          [
            "Links between records work",
            "A test result with no visit loses its meaning",
            "In the demo",
          ],
          ["No record appears twice", "Duplicates inflate counts", "In the demo"],
          [
            "Data arrived within one business day of the request",
            "The federal rule sets this limit for Medicare Advantage plans",
            "In the demo",
          ],
          [
            "Patients who opted out aren't included",
            "Their data shouldn't be there, so we set it aside",
            "In the demo",
          ],
          [
            "Dates are possible",
            "A visit dated after the data was sent is an error",
            "In the demo",
          ],
          [
            "Records go back to January 1, 2016, where the insurer has them",
            "The rule covers service dates from then on",
            "In the full design",
          ],
          [
            "Prior authorization records are included",
            "The rule asks for them",
            "In the full design",
          ],
          [
            "Matching is right",
            "We'll report correct, wrong and uncertain matches",
            "In the full design",
          ],
        ],
        sources: [
          {
            label: "42 CFR 422.121",
            href: "https://www.ecfr.gov/current/title-42/section-422.121",
          },
        ],
      },
      {
        title: "Design choices",
        head: ["Choice", "What we've decided"],
        rows: [
          [
            "Standards",
            "HL7 FHIR, US Core and the Da Vinci PDex guide, versions 2.1.0 and 2.2.0, because insurers won't all use the same one",
          ],
          ["Sign-in", "Both methods insurers may use: SMART Backend Services and UDAP"],
          ["Unsure matches", "A person decides. The tool never merges them by itself"],
          [
            "Scores",
            "Counts for each check. No overall grade, because one number would hide the problem",
          ],
        ],
      },
    ],
    wont: [
      "Keep records for anyone who wasn't matched, including patients who opted out",
      "Guess when two records might be different people",
      "Use real patient data while we build it",
    ],
    proof:
      "We plant known errors in made-up data and count how many the scorecard finds. The demo works the same way.",
    stands: [
      { label: "Done", text: "The design and six working checks" },
      { label: "Next", text: "Two simulated insurers sending full data exports" },
    ],
    faqs: [
      {
        q: "Which insurers does the rule cover?",
        a: "Medicare Advantage plans, state Medicaid and CHIP programs and their managed care plans, and insurers that sell plans on the federal exchange.",
      },
      {
        q: "Can I upload our own data?",
        a: "No. The demo uses made-up data only. Please don't send us patient data by email either.",
      },
      {
        q: "Can you help us now?",
        a: "Yes. Our data engineering service covers this kind of work.",
        link: { label: "Data engineering and integration", href: "/services#data-engineering" },
      },
    ],
    related: ["prior-authorization-metrics", "policy-to-rules"],
  },
  {
    slug: "prior-authorization-metrics",
    name: "Prior authorization metrics kit",
    published: true,
    onHome: false,
    group: "payer",
    statuses: ["Early demo"],
    canTry: true,
    metaTitle: "Prior Authorization Metrics Kit — Nasken",
    metaDescription:
      "See how counting choices change the prior authorization numbers insurers must post each year. Try the calculator and read the definitions.",
    menuLine: "One clear way to count prior authorization",
    audience: "Health insurers, regulators, researchers and reporters",
    title: "One clear way to count prior authorization",
    intro:
      "Health insurers covered by a federal rule must post prior authorization numbers every year. Small counting choices can change those numbers a lot. See how much below.",
    button: { label: "Try it", href: "#try" },
    demo: { id: "metrics", title: "Count the same requests in different ways" },
    problem: {
      text: "The first reports were due March 31, 2026. The rule doesn't set the denominators. CMS's optional template uses total requests, but doesn't say how to count partly approved or withdrawn ones. So two insurers with the same requests can report different numbers, and both can look right.",
      sources: [metricsTemplate, finalRule],
    },
    does: [
      {
        title: "What you can try now",
        items: [
          "A calculator that shows how counting choices change the result",
          "Average and median decision times, with the right units",
        ],
      },
      {
        title: "What the full kit is designed to do",
        items: [
          "Define each required number in plain words and in a format software can read",
          "Calculate all of them from a list of requests",
          "Check a finished report for missing items and missing units",
        ],
      },
    ],
    how: [
      "Load a list of requests and decisions.",
      "Choose how to count the unclear cases. The choices are written down.",
      "Get the numbers, with the definition beside each one.",
      "Check the finished report before you post it.",
    ],
    tables: [
      {
        title: "What insurers have to post",
        intro: "Drug requests are left out.",
        head: ["Item", "Standard requests", "Expedited requests"],
        rows: [
          [
            "The list of items and services that need prior authorization",
            { text: "One list for both", span: 2 },
          ],
          ["Percent approved", "Yes", "Yes"],
          ["Percent denied", "Yes", "Yes"],
          ["Percent approved after appeal", "Yes", "Optional"],
          ["Percent approved after more review time", { text: "One figure for both", span: 2 }],
          ["Average and median time to a decision", "Yes", "Yes"],
        ],
        sources: [
          {
            label: "42 CFR 422.122",
            href: "https://www.ecfr.gov/current/title-42/section-422.122",
          },
          metricsTemplate,
        ],
      },
      {
        title: "Where counting gets unclear",
        head: ["Case", "What CMS says", "What the kit does"],
        rows: [
          [
            "Partly approved requests",
            "Not covered on CMS's template page or in its FAQ",
            "Makes you choose, and records the choice",
          ],
          [
            "Withdrawn requests",
            "Not covered there either",
            "Makes you choose, and records the choice",
          ],
          ["Approved after appeal", "Count them in the approved total", "Follows CMS"],
          [
            "A median under one day",
            'Report it in hours, not as "0 days"',
            "Follows CMS",
          ],
          ["Reports behind a login", "They don't count as public", "Reminds you to check"],
        ],
        sources: [
          {
            label: "CMS: prior authorization FAQ",
            href: "https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/frequently-asked-questions/improving-prior-authorization-processes",
          },
          metricsTemplate,
        ],
      },
    ],
    wont: [
      "Say whether an insurer follows the rule",
      "Rank insurers",
      "Replace legal advice",
    ],
    proof: "Every calculation has a worked example that you can check by hand.",
    stands: [
      { label: "Done", text: "The definitions above and a working calculator" },
      { label: "Next", text: "Calculating every item from one list of requests" },
    ],
    faqs: [
      {
        q: "Who has to post these numbers?",
        a: "The insurers covered by CMS's interoperability rule, including Medicare Advantage plans and Medicaid programs.",
      },
      { q: "Will it be free?", a: "Yes. We intend to release it as open source." },
      {
        q: "Does it need patient data?",
        a: "No. It needs request dates, types and decisions.",
      },
    ],
    related: ["policy-to-rules", "payer-data-scorecard"],
  },
];

// Only published projects. Every page, the menu and the sitemap use this.
export const buildProjects = allProjects.filter((p) => p.published);

export const projectPath = (slug: string) => `/projects/${slug}`;

// Shared copy for the services offering, used by the home page, /services,
// the navbar and the footer.
//
// Rules for this file:
// - Nasken serves healthcare organisations and health insurers only. Do not
//   add other sectors.
// - Describe what we can do and how it works. No clients, results, metrics,
//   certifications or partner status that are not documented.
// - Every published service needs a demo or existing work to link to.

export const assessment = {
  title: "AI and data assessment",
  summary:
    "A 2–4 week review of one area, such as your AI governance, a document workflow or your data pipelines. It ends with a written report and a ranked plan.",
  covers: [
    "Where AI is used or planned, and the risk of each use",
    "Data sources, data quality and interoperability",
    "Document workflows that could be automated, with human review",
    "Access controls, audit logging and where data is stored",
  ],
  delivers: [
    "A written report with findings ranked by impact",
    "A prioritised plan for a pilot or a first project",
    "A walkthrough call with your team",
  ],
  fee: "Fixed fee, agreed before work starts.",
};

export type SubService = { title: string; line: string; tags: string[] };

export type ServiceDemo = {
  label: string;
  href: string;
  // Shown next to the link, e.g. the project's status.
  note: string;
  external: boolean;
};

export type Service = {
  slug: string;
  title: string;
  // false keeps the service out of every page, the navbar, the footer and
  // the metadata. Publish a service only once it has a demo to link to.
  published: boolean;
  description: string;
  deliverables: string[];
  suits: string;
  demo: ServiceDemo | null;
  subServices: SubService[];
};

const allServices: Service[] = [
  {
    slug: "ai-governance",
    title: "AI readiness and governance",
    published: true,
    description:
      "We work out where AI fits in your clinical and administrative work, what could go wrong, and which controls you need before and after you use it. We help you prepare; we do not certify compliance.",
    deliverables: [
      "An inventory of the AI you use or plan to use, with the risk of each use",
      "A data-readiness review: what data you have, where it lives and what is missing",
      "Draft policies and controls for approving, monitoring and retiring AI tools",
      "For health plans, a gap review against state insurance regulators' guidance on insurers' use of AI, such as the NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers",
    ],
    suits:
      "Providers and health plans that are starting to use AI, or already use it without a written policy.",
    // TODO(demo): no public demo for AI readiness and governance yet. Add one
    // (for example, a sample AI inventory and policy template) and link it here.
    demo: null,
    subServices: [
      {
        title: "AI use inventory",
        line: "Every AI tool and use case, with an owner and a risk rating.",
        tags: ["Clinical AI", "Administrative AI"],
      },
      {
        title: "Data readiness",
        line: "Which data is usable for AI, and what needs work first.",
        tags: ["Data quality", "Access"],
      },
      {
        title: "Policies and controls",
        line: "Approval, monitoring and human-review rules your team can follow.",
        tags: ["Governance", "NAIC Model Bulletin"],
      },
    ],
  },
  {
    slug: "document-automation",
    title: "Workflow and document automation",
    published: true,
    description:
      "We build AI pipelines for document-heavy work: intake, review, extraction and routing. A person reviews anything consequential before it takes effect.",
    deliverables: [
      "A pipeline that reads documents, pulls out the fields you need and routes each case",
      "A test set built from your own documents, so accuracy is measured before and after each change",
      "A review screen where your staff check and correct the output",
      "Deployment in your own cloud account, with a log of what the system did and who approved it",
    ],
    suits:
      "Teams that handle prior authorisation requests, claims documents or clinical notes by hand.",
    demo: {
      label: "scribecheck on GitHub",
      href: "https://github.com/NaskenAI/scribecheck",
      note: "Checks AI-written clinical notes against the consultation transcript. Pre-alpha.",
      external: true,
    },
    subServices: [
      {
        title: "Clinical documentation checks",
        line: "Compare AI-written notes with the source for omissions and changed facts.",
        tags: ["Clinical notes", "Evaluation"],
      },
      {
        title: "Prior authorisation",
        line: "Pull the facts a reviewer needs from the request and attached records.",
        tags: ["Extraction", "Human review"],
      },
      {
        title: "Claims documents",
        line: "Sort, extract and route incoming claims paperwork.",
        tags: ["Classification", "Routing"],
      },
    ],
  },
  {
    slug: "data-engineering",
    title: "Data engineering and integration",
    published: true,
    description:
      "We get health data ready for AI and for other systems to use: pipelines, FHIR and HL7 interoperability, and data-quality checks.",
    deliverables: [
      "Pipelines that move data from EHR exports, CSVs and HL7 v2 feeds into FHIR R4",
      "Terminology mapping from local codes to standard code systems",
      "Conformance validation and a data-quality report for each load",
      "FHIR-based data APIs for health plans",
    ],
    suits:
      "Health tech companies and providers with legacy data, and health plans building FHIR APIs.",
    // TODO(demo): no public demo yet. This links to the FHIR toolkit, which is
    // in development and has no public demo. Replace with a demo when one exists.
    demo: {
      label: "Our FHIR interoperability toolkit",
      href: "/#products",
      note: "In development. No public demo yet.",
      external: false,
    },
    subServices: [
      {
        title: "Legacy-to-FHIR conversion",
        line: "CSV, EHR and HL7 v2 data converted to FHIR resources.",
        tags: ["FHIR R4", "HL7 v2"],
      },
      {
        title: "Terminology mapping",
        line: "Local codes mapped to standard terminologies.",
        tags: ["Terminology", "Mapping"],
      },
      {
        title: "Validation and data quality",
        line: "Conformance checks and a data-quality report for each load.",
        tags: ["Validation", "Data quality"],
      },
    ],
  },
  {
    slug: "edge-ai",
    title: "Edge AI",
    published: false,
    description:
      "We run models on devices for remote patient monitoring and medical devices: compression and quantisation, porting to device chips and microcontrollers, and on-device testing.",
    deliverables: [
      "A compressed, quantised model that fits your device's memory and power budget",
      "The model ported to your target chip or microcontroller",
      "On-device tests of accuracy and speed against the original model",
    ],
    suits:
      "Health tech and medical device companies that need AI to run on the device rather than in the cloud.",
    // TODO(demo): unpublished until there is a public demo of on-device AI.
    demo: null,
    subServices: [
      {
        title: "Model compression",
        line: "Quantisation and pruning to fit the device.",
        tags: ["Quantisation", "Pruning"],
      },
      {
        title: "Porting",
        line: "Models running on device chips and microcontrollers.",
        tags: ["Microcontrollers", "Device chips"],
      },
      {
        title: "On-device testing",
        line: "Accuracy and speed measured on the real hardware.",
        tags: ["Testing", "Benchmarks"],
      },
    ],
  },
  {
    slug: "inference-cost",
    title: "AI cost and inference optimisation",
    published: false,
    description:
      "We lower the cost of running clinical and administrative AI at volume: right-sized models, lower token and compute spend, and a clear split between what runs in the cloud and what runs on device.",
    deliverables: [
      "A breakdown of what each AI workload costs to run",
      "Smaller or cheaper models where they meet your accuracy bar, tested on your data",
      "Changes to prompts, caching and batching that cut token and compute spend",
    ],
    suits:
      "Organisations whose AI costs grow with every document, claim or patient processed.",
    // TODO(demo): unpublished until there is a public demo or worked example.
    demo: null,
    subServices: [
      {
        title: "Cost breakdown",
        line: "Spend per workload, per document and per model.",
        tags: ["Tokens", "Compute"],
      },
      {
        title: "Right-sizing",
        line: "The smallest model that meets your accuracy bar.",
        tags: ["Model selection", "Evaluation"],
      },
      {
        title: "Cloud or device",
        line: "Decide what runs in the cloud and what runs on device.",
        tags: ["Cloud", "On-device"],
      },
    ],
  },
];

// Only published services. Every page, the navbar and the footer use this.
export const services = allServices.filter((s) => s.published);

export const serviceTitle = (slug: string) =>
  allServices.find((s) => s.slug === slug)?.title ?? slug;

export type Audience = {
  slug: string;
  title: string;
  eyebrow: string;
  problems: string[];
  serviceSlugs: string[];
  firstEngagement: string;
};

export const audiences: Audience[] = [
  {
    slug: "providers",
    title: "Healthcare providers",
    eyebrow: "Hospitals, clinics and labs",
    problems: [
      "Clinicians spend time checking AI-drafted notes for errors",
      "Staff key in referrals and prior authorisation paperwork by hand",
      "Clinical data sits in exports and spreadsheets that other systems cannot read",
    ],
    serviceSlugs: ["ai-governance", "document-automation", "data-engineering"],
    firstEngagement:
      "A 2–4 week assessment of one workflow, then a pilot on that workflow.",
  },
  {
    slug: "health-tech",
    title: "Health tech companies",
    eyebrow: "Software and digital health",
    problems: [
      "Customers ask how your AI is governed and tested",
      "Each new customer means a one-off data conversion",
      "Model changes ship without measured accuracy",
    ],
    serviceSlugs: ["data-engineering", "document-automation", "ai-governance"],
    firstEngagement:
      "A 2–4 week review of your data pipeline or AI testing, then a scoped build.",
  },
  {
    slug: "health-plans",
    title: "Health plans",
    eyebrow: "Health insurers",
    problems: [
      "State insurance regulators have issued guidance on insurers' use of AI, and you need to show how you meet it",
      "Prior authorisation and claims documents are reviewed by hand",
      "Member and provider data needs to be available through FHIR-based APIs",
    ],
    serviceSlugs: ["ai-governance", "document-automation", "data-engineering"],
    firstEngagement:
      "A 2–4 week AI governance gap review, then a pilot on one document workflow.",
  },
];

export const engagementModels = [
  {
    title: "Fixed-scope assessment",
    description:
      "Two to four weeks at a fixed fee agreed before we start. You get a written report, findings ranked by impact and a plan for what to do next.",
  },
  {
    title: "Scoped project",
    description:
      "A defined build, such as a document pipeline or a FHIR conversion. Deliverables, timeline and price are agreed up front.",
  },
  {
    title: "Embedded engineering capacity",
    description:
      "Our engineers join your team and work in your repositories and tools, under your direction. A small senior team leads the work, with engineering capacity in India.",
  },
];

// Only platforms and standards named in our service descriptions. Add to
// this list only what the team actually works with.
export const technologies = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "AWS Bedrock",
  "Azure OpenAI",
  "Vertex AI",
  "FHIR R4",
  "HL7 v2",
];

export const trustPoints = [
  {
    title: "NVIDIA Inception member",
    description: "Part of NVIDIA's programme for startups.",
  },
  {
    title: "Built in your own cloud",
    description:
      "We work inside your AWS, Azure or GCP account, so your data and code stay with you.",
  },
  {
    title: "Fixed-fee starting point",
    description:
      "Engagements can start with a 2–4 week assessment at a fixed fee agreed before work starts.",
  },
];

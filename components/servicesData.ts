// Services shown on the home page and /services.
//
// Rules for this file:
// - The services shown are for healthcare, public health and health insurers.
//   Work outside healthcare is mentioned on /who-we-work-with only.
// - Describe what we can do and how it works. No clients, results, metrics,
//   certifications or partner status that are not documented.
// - Every published service needs a demo or existing work to link to.

import { scribecheck } from "@/components/projectsData";

export type ServiceExample = {
  name: string;
  note: string;
  // Omit for work that isn't public yet.
  href?: string;
};

export type Service = {
  slug: string;
  title: string;
  // false keeps the service off every page, the menus and the metadata.
  // Publish a service only once it has a demo to link to.
  published: boolean;
  // Home-page card.
  summary: string;
  homePoints: string[];
  // Shown on the home-page card when the service has no public example.
  homeNote: string;
  // /services.
  intro: string;
  whatWeDo: string[];
  whatYouGet: string[];
  whoFor: string;
  typicalEngagement: string;
  example: ServiceExample | null;
};

const allServices: Service[] = [
  {
    slug: "ai-governance",
    title: "AI readiness and governance",
    published: true,
    summary:
      "Know which AI uses are worth funding, and show regulators and boards how they're controlled.",
    homePoints: [
      "Inventory of AI uses and their risks",
      "Policies, controls and review steps",
      "For health insurers: mapped to state insurance regulators' guidance, such as the NAIC model bulletin",
    ],
    homeNote: "Starts with the two-week assessment",
    intro:
      "AI tools often arrive team by team, with no shared record of what is in use, what data it touches or who reviews it. We help you decide which uses are worth funding, and show boards and regulators how each one is controlled. We help you prepare; we don't certify compliance.",
    whatWeDo: [
      "List every AI use and the data it touches",
      "Rate each use for risk and value",
      "Write policies, controls and review steps your teams can follow",
      "For health insurers, map controls to state insurance regulators' guidance, such as the NAIC Model Bulletin on the Use of Artificial Intelligence Systems by Insurers",
    ],
    whatYouGet: [
      "An AI inventory and risk register",
      "A governance policy and review process",
      "A roadmap ranked by impact and effort",
    ],
    whoFor: "Providers and health insurers adopting AI tools",
    typicalEngagement:
      "The two-week assessment, then a governance setup project",
    example: {
      name: "AI inventory template",
      note: "Free spreadsheet and guide for Massachusetts health insurers.",
      href: "/resources/ai-inventory-template",
    },
  },
  {
    slug: "document-automation",
    title: "Workflow and document automation",
    published: true,
    summary:
      "Take re-keying and manual checking out of clinical and claims paperwork, with a person reviewing anything consequential.",
    homePoints: [
      "Checks on AI scribe notes before they're signed",
      "Prior authorization and claims document extraction",
      "Test sets, so changes are checked before release",
    ],
    homeNote: "",
    intro:
      "Clinical and claims staff spend hours re-keying and checking documents. AI can take much of that work, as long as a person reviews anything consequential and every change is tested before release.",
    whatWeDo: [
      "Check AI scribe notes against the consultation transcript before they're signed",
      "Extract data from prior authorization requests and claims documents",
      "Send uncertain or high-impact cases to a person for review",
      "Build test sets so model and prompt changes are checked before release",
    ],
    whatYouGet: [
      "A working pipeline in your own cloud",
      "Accuracy measured on your own documents",
      "A runbook your team can operate",
    ],
    whoFor: "Providers, health tech companies and health insurers",
    typicalEngagement: "A 4–6 week pilot on your own data",
    example: {
      name: "scribecheck",
      note: `${scribecheck.statusText}. Runs offline; tested on development data so far.`,
      href: scribecheck.href,
    },
  },
  {
    slug: "data-engineering",
    title: "Data engineering and integration",
    published: true,
    summary: "Get your data into the shape AI tools and regulators need.",
    homePoints: [
      "FHIR and HL7 interfaces and mapping",
      "Data APIs for health insurers under CMS-0057",
      "A data-quality report for every conversion",
    ],
    homeNote: "Example: FHIR toolkit (in development)",
    intro:
      "AI and reporting projects stall when data sits in legacy formats and in systems that can't exchange it. We build the interfaces and pipelines that get it into standard, checked form.",
    whatWeDo: [
      "Build FHIR and HL7 v2 interfaces",
      "Convert legacy CSV and spreadsheet data to FHIR, with terminology mapping",
      "Build the patient access, provider access, payer-to-payer and prior authorization APIs that CMS-0057 requires of many health plans",
      "Validate every conversion and report on data quality",
    ],
    whatYouGet: [
      "Documented, tested interfaces",
      "Validated FHIR resources",
      "A data-quality report for each conversion",
    ],
    whoFor: "Health tech companies and health insurers",
    typicalEngagement: "A scoped project at a price agreed in advance",
    // TODO(demo): the FHIR toolkit has no public demo yet. Link one when it exists.
    example: {
      name: "FHIR interoperability toolkit",
      note: "In development, not yet public.",
    },
  },
  {
    slug: "edge-ai",
    title: "Edge AI",
    published: false,
    summary:
      "Run models on devices for remote patient monitoring and medical devices.",
    homePoints: [
      "Model compression and quantization",
      "Porting to device chips and microcontrollers",
      "On-device testing",
    ],
    homeNote: "",
    intro:
      "We run models on devices for remote patient monitoring and medical devices: compression and quantization, porting to device chips and microcontrollers, and on-device testing.",
    whatWeDo: [
      "Compress and quantize models to fit the device's memory and power budget",
      "Port models to the target chip or microcontroller",
      "Test accuracy and speed on the real hardware",
    ],
    whatYouGet: [
      "A model that runs on your device",
      "On-device test results against the original model",
    ],
    whoFor:
      "Health tech and medical device companies that need AI to run on the device",
    typicalEngagement: "A scoped project at a price agreed in advance",
    // TODO(demo): unpublished until there is a public demo of on-device AI.
    example: null,
  },
  {
    slug: "inference-cost",
    title: "AI cost and inference optimization",
    published: false,
    summary:
      "Lower the cost of running clinical and administrative AI at volume.",
    homePoints: [
      "Cost per workload",
      "Right-sized models",
      "Cloud or device",
    ],
    homeNote: "",
    intro:
      "We lower the cost of running clinical and administrative AI at volume: right-sized models, lower token and compute spend, and a clear split between what runs in the cloud and what runs on device.",
    whatWeDo: [
      "Break down what each AI workload costs to run",
      "Test smaller or cheaper models against your accuracy bar",
      "Cut token and compute spend with prompt, caching and batching changes",
    ],
    whatYouGet: [
      "A cost breakdown per workload",
      "Model and infrastructure changes, tested on your data",
    ],
    whoFor:
      "Organizations whose AI costs grow with every document, claim or patient processed",
    typicalEngagement: "A scoped project at a price agreed in advance",
    // TODO(demo): unpublished until there is a public demo or worked example.
    example: null,
  },
];

// Only published services. Every page, the menus and the metadata use this.
export const services = allServices.filter((s) => s.published);

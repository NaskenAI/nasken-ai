// Shared copy for the services offering, used by the home page and /services.

export const assessment = {
  title: "Two-week technical assessment",
  summary:
    "A senior review of your architecture, AI plans or codebase, ending with a written report and a prioritised roadmap.",
  covers: [
    "System architecture and reliability",
    "AI and ML systems, or your plans for them",
    "Code quality and delivery practices",
    "Cloud setup and cost",
  ],
  delivers: [
    "A written report with findings ranked by impact",
    "A prioritised roadmap for the next quarter",
    "A walkthrough call with your team",
  ],
  fee: "Fixed fee, agreed before work starts.",
};

export type SubService = { title: string; line: string; tags: string[] };

export type Service = {
  slug: string;
  title: string;
  description: string;
  points: string[];
  subServices: SubService[];
};

export const services: Service[] = [
  {
    slug: "ai-agents",
    title: "Custom AI agents and RAG systems",
    description:
      "Internal knowledge assistants, intake bots and workflow automation built on AWS Bedrock, Azure OpenAI or Vertex AI.",
    points: [
      "Retrieval over your documents, tickets and internal wikis",
      "Evaluation sets, so changes are tested before release",
      "Deployed in your cloud account, with access controls you manage",
    ],
    subServices: [
      {
        title: "Knowledge assistants",
        line: "Answers grounded in your internal documents.",
        tags: ["RAG", "AWS Bedrock"],
      },
      {
        title: "Intake bots",
        line: "Structured intake from forms, chat or email.",
        tags: ["Azure OpenAI", "Vertex AI"],
      },
      {
        title: "Workflow automation",
        line: "Agents that complete multi-step tasks across your systems.",
        tags: ["APIs", "Agents"],
      },
    ],
  },
  {
    slug: "cloud-engineering",
    title: "Software and cloud engineering",
    description:
      "Backend and data infrastructure, cloud architecture and cost optimisation, built inside your own AWS, Azure or GCP account.",
    points: [
      "Backend services and APIs",
      "Data pipelines and storage",
      "Architecture reviews and cost optimisation",
    ],
    subServices: [
      {
        title: "Backend and data",
        line: "Services and pipelines your team can maintain.",
        tags: ["APIs", "Data pipelines"],
      },
      {
        title: "Cloud architecture",
        line: "Infrastructure set up in your own account.",
        tags: ["AWS", "Azure", "GCP"],
      },
      {
        title: "Cost optimisation",
        line: "Find and remove unnecessary cloud spend.",
        tags: ["Billing review", "Right-sizing"],
      },
    ],
  },
  {
    slug: "crm-automation",
    title: "CRM and workflow automation",
    description:
      "HubSpot and Salesforce integrations, AI lead qualification and automated follow-ups.",
    points: [
      "Integrations between your CRM and other systems",
      "AI lead qualification and routing",
      "Automated follow-ups and reporting",
    ],
    subServices: [
      {
        title: "CRM integrations",
        line: "Connect HubSpot or Salesforce to your other tools.",
        tags: ["HubSpot", "Salesforce"],
      },
      {
        title: "Lead qualification",
        line: "Score and route inbound leads.",
        tags: ["AI", "Routing"],
      },
      {
        title: "Follow-up automation",
        line: "Scheduled and triggered follow-ups.",
        tags: ["Workflows", "Email"],
      },
    ],
  },
  {
    slug: "fhir-engineering",
    title: "Healthcare data and FHIR engineering",
    description:
      "Legacy CSV and EHR data converted to FHIR, with validation and data-quality reporting, for digital health companies and clinics.",
    points: [
      "Mapping legacy CSV and EHR data to FHIR",
      "Terminology mapping and conformance validation",
      "Data-quality reports for each conversion",
    ],
    subServices: [
      {
        title: "Legacy-to-FHIR conversion",
        line: "CSV and EHR exports converted to FHIR resources.",
        tags: ["FHIR R4", "CSV", "EHR"],
      },
      {
        title: "Terminology mapping",
        line: "Local codes mapped to standard terminologies.",
        tags: ["Terminology", "Mapping"],
      },
      {
        title: "Validation and reporting",
        line: "Conformance checks and data-quality reports.",
        tags: ["Validation", "Data quality"],
      },
    ],
  },
];

export const audiences = [
  {
    slug: "startups",
    title: "Startups",
    eyebrow: "Build the first version",
    points: [
      "Architecture review before you scale",
      "First AI features, built and evaluated",
      "Cloud set up correctly from the start",
    ],
  },
  {
    slug: "scale-ups",
    title: "Scale-ups",
    eyebrow: "Grow existing systems",
    points: [
      "Reliability and cloud cost reviews",
      "AI added to existing products",
      "Additional senior engineering capacity",
    ],
  },
  {
    slug: "established-companies",
    title: "Established companies",
    eyebrow: "Modernise and automate",
    points: [
      "Internal knowledge assistants",
      "CRM and workflow automation",
      "Integration with existing systems",
    ],
  },
  {
    slug: "digital-health",
    title: "Digital health companies",
    eyebrow: "Health data and FHIR",
    points: [
      "Legacy data converted to FHIR",
      "Terminology mapping and validation",
      "Data-quality reporting",
    ],
  },
  {
    slug: "hospitals-clinics",
    title: "Hospitals, clinics and labs",
    eyebrow: "Pilot our products",
    points: [
      "Post-discharge remote monitoring",
      "FHIR interoperability toolkit",
      "Pilot partnerships",
    ],
  },
];

// Only platforms named in our service descriptions. Add to this list only
// what the team actually works with.
export const technologies = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "AWS Bedrock",
  "Azure OpenAI",
  "Vertex AI",
  "HubSpot",
  "Salesforce",
  "FHIR R4",
];

// Every figure here must be literally true today.
export const stats = [
  { value: "2 weeks", label: "Technical assessment, at a fixed fee" },
  { value: "3", label: "Cloud platforms: AWS, Azure and GCP" },
  { value: "4", label: "Service areas" },
  { value: "2", label: "Healthcare products in development" },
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
      "Engagements can start with a two-week assessment at a fixed fee agreed before work starts.",
  },
];

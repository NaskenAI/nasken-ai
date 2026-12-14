// Products shown on /products, the home page and /work.
//
// Rules for this file:
// - State each product's real status. Don't call a product available,
//   validated or in use until it is.
// - Only healthcare products. Student and research projects don't go here.

export type ProductChip = { label: string; tone: "accent" | "neutral" };

export type ProductAction = {
  label: string;
  href: string;
  primary?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  // Area shown above the name on the home page, e.g. "Clinical documentation".
  area: string;
  chips: ProductChip[];
  tagline: string;
  // One or two sentences for the home-page card.
  homeDescription: string;
  featuresLabel: string;
  features: string[];
  whoFor: string;
  status: string;
  actions: ProductAction[];
  openSource: boolean;
  showOnHome: boolean;
};

export const products: Product[] = [
  {
    slug: "scribecheck",
    name: "scribecheck",
    area: "Clinical documentation",
    chips: [
      { label: "Open source", tone: "accent" },
      { label: "Pre-alpha", tone: "neutral" },
    ],
    tagline:
      "Checks AI-written clinical notes against the consultation transcript before a clinician signs them.",
    homeDescription:
      "Checks AI-written clinical notes against the consultation transcript and flags what doesn't match.",
    featuresLabel: "What it does",
    features: [
      "Flags omissions, changed facts and unsupported statements",
      "Runs offline",
      "First development release published on PyPI",
    ],
    whoFor: "Providers and health tech companies using AI scribes",
    status: "Pre-alpha, tested on development data so far",
    actions: [
      {
        label: "View on GitHub",
        href: "https://github.com/NaskenAI/scribecheck",
        primary: true,
      },
      { label: "PyPI package", href: "https://pypi.org/project/scribecheck/" },
    ],
    openSource: true,
    showOnHome: true,
  },
  {
    slug: "fhir-toolkit",
    name: "FHIR interoperability toolkit",
    area: "Health data interoperability",
    chips: [
      { label: "In development", tone: "neutral" },
      { label: "Open to pilot partners", tone: "accent" },
    ],
    tagline:
      "Converts legacy clinical data, such as CSVs and spreadsheets, into standards-conformant FHIR.",
    homeDescription:
      "Converts legacy CSV and spreadsheet data to FHIR, with terminology mapping, validation and a data-quality report for each conversion.",
    featuresLabel: "Components",
    features: [
      "Legacy-to-FHIR mapping",
      "Terminology mapping",
      "Conformance validation",
      "Data-quality reporting",
      "Human review interface",
    ],
    whoFor:
      "Providers, labs, health tech companies and health insurers with legacy data",
    status: "In development. Not yet public.",
    actions: [{ label: "Discuss a pilot", href: "/contact", primary: true }],
    openSource: false,
    showOnHome: true,
  },
  {
    slug: "thoughtlog",
    name: "ThoughtLog",
    area: "Mental health",
    chips: [
      { label: "In development", tone: "neutral" },
      { label: "Not yet available", tone: "neutral" },
    ],
    tagline:
      "A journaling app for therapy patients to use between sessions, with a summary their therapist can read.",
    homeDescription:
      "A journaling app for therapy patients to use between sessions, with a summary their therapist can read.",
    featuresLabel: "What it does",
    features: [
      "Patients journal by typing, by photographing a handwritten page, or by voice",
      "Patients review and edit the summary before it's shared",
      "A separate app lets the therapist read the summary",
    ],
    whoFor: "Therapists and mental health practices",
    status: "In development. Patient app planned for Android.",
    actions: [{ label: "Talk to us about it", href: "/contact", primary: true }],
    openSource: false,
    showOnHome: false,
  },
];

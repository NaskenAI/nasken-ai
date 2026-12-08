// Approved service copy (Inputs). Used by the home page.
// Name only these platforms anywhere on the site.

export type Service = { slug: string; title: string; description: string };

export const services: Service[] = [
  {
    slug: "assessment",
    title: "Two-week technical assessment",
    description:
      "A fixed-fee senior review of your architecture, AI plans or code, ending in a written report and roadmap.",
  },
  {
    slug: "ai-agents",
    title: "Custom AI agents and RAG systems",
    description:
      "Knowledge assistants and agents connected to the systems your team already uses, on AWS Bedrock, Azure OpenAI or Vertex AI.",
  },
  {
    slug: "agent-setup",
    title: "AI agent setup and evals",
    description:
      "A shared memory for your team's agents, written instructions for the jobs they repeat, and tests that show whether a change made them better or worse.",
  },
  {
    slug: "cloud-engineering",
    title: "Software and cloud engineering",
    description: "Building and reviewing software and cloud systems on AWS, Azure and Google Cloud.",
  },
  {
    slug: "crm-automation",
    title: "CRM and workflow automation",
    description: "Automating sales and operations workflows in HubSpot and Salesforce.",
  },
];

export const technologies = [
  "AWS",
  "Azure",
  "Google Cloud",
  "AWS Bedrock",
  "Azure OpenAI",
  "Vertex AI",
  "HubSpot",
  "Salesforce",
];

// Topics give the resources page its color. Each resource belongs to one.
//
// Every color pair here passes WCAG AA for the text it is used with.
export type TopicKey = "scribes" | "insurance" | "choosing" | "staff";

export type Topic = {
  label: string;
  // Small dot beside the topic's name.
  dot: string;
  // Solid background for a guide's picture, and the text color that sits on it.
  ground: string;
  onGround: string;
  // Light background for a template's picture.
  pale: string;
  // Dark shade for text and marks on white or on `pale`.
  deep: string;
  // Mid shade for bars and shapes.
  mid: string;
};

// Teal and navy lead; coral and cream stay soft. Keep it that way: no bright
// fills beyond these.
export const topics: Record<TopicKey, Topic> = {
  scribes: {
    label: "AI scribes",
    dot: "#E84D38",
    ground: "#FCDDD6",
    onGround: "#4A140C",
    pale: "#FEF2EF",
    deep: "#902919",
    mid: "#F26C5A",
  },
  insurance: {
    label: "Insurance rules",
    dot: "#0E7C7B",
    ground: "#0A6968",
    onGround: "#FFFFFF",
    pale: "#EAF7F7",
    deep: "#085554",
    mid: "#2FA5A4",
  },
  choosing: {
    label: "Choosing and testing AI",
    dot: "#C08A2B",
    ground: "#F8EFDC",
    onGround: "#0B1F2A",
    pale: "#FBF6EA",
    deep: "#6B4A12",
    mid: "#D3A550",
  },
  staff: {
    label: "Clinic staff rules",
    dot: "#3F5C6B",
    ground: "#28414E",
    onGround: "#FFFFFF",
    pale: "#EDF2F5",
    deep: "#28414E",
    mid: "#67828F",
  },
};

// Keyed by the last part of the address, so a link can move without losing its
// topic. A resource that isn't listed still works; it uses the fallback.
const topicBySlug: Record<string, TopicKey> = {
  "ai-scribe-note-check": "scribes",
  "ai-scribe-patient-consent-by-state": "scribes",
  "ai-scribe-patient-consent-massachusetts": "scribes",
  scribecheck: "scribes",
  "ai-scribe-note-review-sheet": "scribes",
  "cms-0057-f-deadlines": "insurance",
  "ai-coverage-denials": "insurance",
  "ai-inventory-template": "insurance",
  "cms-0057-f-readiness-checklist": "insurance",
  "ai-inventory-template-massachusetts-health-insurers": "insurance",
  "ai-vendor-questions": "choosing",
  "choose-healthcare-ai-consultant": "choosing",
  "ai-pilot-plan": "choosing",
  "ai-vendor-scorecard": "choosing",
  "ai-pilot-planner": "choosing",
  "chatgpt-patient-information": "staff",
  "clinic-ai-policy": "staff",
  "ai-policy-template-for-clinics": "staff",
  // Projects, for the pictures on /projects and /rural-health.
  "evidence-checker": "insurance",
  "policy-to-rules": "insurance",
  "payer-data-scorecard": "insurance",
  "prior-authorization-metrics": "insurance",
  "remote-patient-monitoring": "insurance",
  interoperability: "insurance",
};

export const resourceSlug = (href: string) =>
  (href.split("/").pop() ?? "").replace(/\.\w+$/, "");

export const topicOf = (href: string): TopicKey =>
  topicBySlug[resourceSlug(href)] ?? "choosing";

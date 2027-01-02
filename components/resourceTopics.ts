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

export const topics: Record<TopicKey, Topic> = {
  scribes: {
    label: "AI scribes",
    dot: "#E84D38",
    ground: "#F9B8AB",
    onGround: "#4A140C",
    pale: "#FDE6E0",
    deep: "#902919",
    mid: "#E84D38",
  },
  insurance: {
    label: "Insurance rules",
    dot: "#0E7C7B",
    ground: "#0A6968",
    onGround: "#FFFFFF",
    pale: "#CFEDED",
    deep: "#085554",
    mid: "#2FA5A4",
  },
  choosing: {
    label: "Choosing and testing AI",
    dot: "#D9930D",
    ground: "#F7C657",
    onGround: "#3B2700",
    pale: "#FDF0CC",
    deep: "#704A00",
    mid: "#D9930D",
  },
  staff: {
    label: "Clinic staff rules",
    dot: "#5B5FC7",
    ground: "#4A4EA8",
    onGround: "#FFFFFF",
    pale: "#E4E5F8",
    deep: "#35388A",
    mid: "#7C80DB",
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
};

export const resourceSlug = (href: string) =>
  (href.split("/").pop() ?? "").replace(/\.\w+$/, "");

export const topicOf = (href: string): TopicKey =>
  topicBySlug[resourceSlug(href)] ?? "choosing";

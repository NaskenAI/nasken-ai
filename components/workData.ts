// Content for /work. Each section shows only when its list has entries, so
// leave a list empty rather than adding placeholders.

export type CaseStudy = {
  // e.g. "Regional health insurer"
  organizationType: string;
  service: string;
  headline: string;
  problem: string;
  whatWeDid: string;
  result: string;
  // Optional link to a full write-up.
  href?: string;
};

export type PublicComment = {
  agency: string;
  // e.g. "March 2027"
  date: string;
  title: string;
  // Link to the comment, e.g. on regulations.gov.
  href: string;
};

// Publish a case study only with the client's written permission.
export const caseStudies: CaseStudy[] = [];

export const publicComments: PublicComment[] = [];

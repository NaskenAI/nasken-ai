// Company, contact and link details used across the site, including the footer,
// privacy policy and terms. Change them here so every page stays in step.

export const company = {
  name: "Nasken",
  legalName: "Nasken Inc.",
  incorporation: "a Delaware corporation",
  email: "info@nasken.ai",
  address: ["867 Boylston Street, 5th Floor", "Boston, MA 02116"],
  linkedin: "https://www.linkedin.com/company/nasken",
  founderLinkedin: "https://www.linkedin.com/in/sandeshgv",
  healthSite: "https://www.naskenhealth.com",
  governingLaw: "the Commonwealth of Massachusetts",
  courts: "the state or federal courts located in Massachusetts",
  // Every booking link on the site uses this. Keep utm_source so Calendly
  // shows which site a booking came from.
  booking: "https://calendly.com/sandeshgv-nasken/30min?utm_source=naskenai",
};

// Props for links that leave the site: new tab, no window.opener.
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

// Update when either legal page changes in substance.
export const legalLastUpdated = "4 December 2026";

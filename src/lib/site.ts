// Public facts about the service, shared by the marketing and legal pages.
export const site = {
  name: "SiteForge",
  url: "https://siteforge.madebygio.dev",
  contactEmail: "giorgi@madebygio.dev",
  operator: "Giorgi, an independent developer based in Tbilisi, Georgia",
  builderUrl: "https://madebygio.dev",
  githubUrl: "https://github.com/geopero123",
  // Update whenever the Privacy Policy, Terms or Refund Policy change.
  policiesUpdated: "20 December 2026",
} as const;

export const contactHref = `mailto:${site.contactEmail}`;

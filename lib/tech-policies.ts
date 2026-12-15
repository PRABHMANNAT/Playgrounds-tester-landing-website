export const techPolicyBase = "/tech-solutions/policies";

export const techPolicyLinks = [
  { slug: "privacy", label: "Privacy Policy" },
  { slug: "terms", label: "Terms & Conditions" },
  { slug: "cookies", label: "Cookies" },
  { slug: "refunds", label: "Refunds" },
  { slug: "accessibility", label: "Accessibility" },
  { slug: "cookie-settings", label: "Cookie settings" },
] as const;

export type TechPolicySlug = (typeof techPolicyLinks)[number]["slug"];

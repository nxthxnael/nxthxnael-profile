// Intentionally public contact address; forwards through Cloudflare Email Routing.
export const contactEmail = "info@nxthxnael.dev";

export const socials = [
  { href: "https://github.com/nxthxnael", label: "GitHub" },
  { href: "https://linkedin.com/in/nxthxnael", label: "LinkedIn" },
];

/** What a visitor can ask about. Links preselect one with /contact?topic=<id>. */
export const enquiryTopics = [
  { id: "website", label: "A new website" },
  { id: "web-app", label: "An online shop or web app" },
  { id: "care", label: "Care for a site I already have" },
  { id: "design", label: "Brand or product design" },
  { id: "advice", label: "Advice on a product or business" },
  { id: "other", label: "Something else" },
];

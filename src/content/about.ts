export const bio = [
  "I'm Nathanael Mutua, known online as nxthxnael, a software engineer in Nairobi. I move between writing code, designing interfaces, and building businesses, usually all on the same project.",
  "I'm currently an IT Intern on NCBA Group's SAP Developer & Support team. Before that I built production web apps, mobile apps and REST APIs as an attaché and intern, and I graduated in Software Engineering from Murang'a University of Technology (Second Class Upper, 2026).",
  "That range means I can take something from a rough idea to a shipped product without losing the thread between them: I can scope it, design it, build it, and figure out how it should make money. I'm especially drawn to fintech and tools for East African businesses.",
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Development",
    skills: [
      "TypeScript",
      "React",
      "React Native",
      "Flutter",
      "Node.js",
      "Go",
      "PostgreSQL",
      "SAP",
    ],
  },
  {
    category: "Design",
    skills: ["Product Design", "UI/UX", "Design Systems", "Figma"],
  },
  {
    category: "Business & delivery",
    skills: ["Product Strategy", "Agile/Scrum", "Jira", "Client Delivery"],
  },
];

export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
};

export const timeline: TimelineEntry[] = [
  {
    period: "Oct 2026 – Present",
    title: "IT Intern, SAP Developer & Support · NCBA Group",
    description: "Developing on and supporting NCBA's SAP systems.",
  },
  {
    period: "May – Jun 2026",
    title: "Project Management Associate Intern · Excelerate",
    description:
      "Ran Jira workflows across 4 concurrent projects, cutting design-to-delivery time by 20%. Star Performer.",
  },
  {
    period: "Jan – Feb 2026",
    title: "Flutter Mobile Developer Intern · Excelerate",
    description:
      "Built 12 reusable UI components for a cross-platform learning app and integrated its REST APIs. Star Performer.",
  },
  {
    period: "May – Aug 2025",
    title: "Software Engineer Attaché · Teach2Give (The Jitu)",
    description:
      "Built 2 production web apps end to end and 9 REST APIs, with OAuth2 security and CI/CD deployments.",
  },
  {
    period: "2022 – 2026",
    title: "B.Sc. Software Engineering · Murang'a University of Technology",
    description: "Graduated Second Class Upper Division.",
  },
];

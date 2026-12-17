import type { site } from "../content/site";

export type SearchEntry = {
  label: string;
  group: "Section" | "Experience" | "Project" | "Competency";
  href: string;
};

export const searchEntries = (s: typeof site): SearchEntry[] => [
  { label: "Work", group: "Section", href: "#work" },
  { label: "Core competencies", group: "Section", href: "#competencies" },
  { label: "Projects", group: "Section", href: "#projects" },
  { label: "About me", group: "Section", href: "#about" },
  { label: "Contact", group: "Section", href: "#contact" },
  ...s.experience.map((e) => ({ label: e.company, group: "Experience" as const, href: "#work" })),
  ...s.projects.map((p) => ({ label: p.title, group: "Project" as const, href: "#projects" })),
  ...s.competencies.map((c) => ({ label: c.title, group: "Competency" as const, href: "#competencies" })),
];

export const filterEntries = (entries: SearchEntry[], q: string): SearchEntry[] => {
  const needle = q.trim().toLowerCase();
  return entries.filter((e) => e.label.toLowerCase().includes(needle));
};

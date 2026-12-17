import { expect, test } from "bun:test";
import { parseEmphasis } from "./emphasis";
import { links } from "./links";
import { site } from "./site";

test("parseEmphasis splits bold runs", () => {
  expect(parseEmphasis("a **b** c")).toEqual([
    { text: "a ", bold: false }, { text: "b", bold: true }, { text: " c", bold: false },
  ]);
  expect(parseEmphasis("plain")).toEqual([{ text: "plain", bold: false }]);
});

test("every provided link is https, the resume path or a plain email", () => {
  const all = [...Object.values(links.companies), ...Object.values(links.projects),
    links.x, links.linkedin, links.github, links.calendly, links.viewAllExperience];
  for (const l of all) if (l !== null) expect(l).toMatch(/^https:\/\//);
  if (links.resume !== null) expect(links.resume).toMatch(/^https:\/\/|^\/resume\.pdf$/);
  if (links.email !== null) expect(links.email).toMatch(/^[^@\s]+@[^@\s]+$/);
});

test("content matches design counts", () => {
  expect(site.experience.map(e => e.company)).toEqual(["ChainDoX", "Mitra Prodin", "Megatha Tech & Web3"]);
  expect(site.competencies).toHaveLength(10);
  expect(site.projects.map(p => p.title)).toEqual(["NekoTip", "Multos", "Personal Finance Manager", "Bali Blockchain Weeks"]);
  expect(site.experience[0].bullets[1]).toContain("**80%**");
});

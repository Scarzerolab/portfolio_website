type Url = string | null;

export type Links = {
  x: Url;
  linkedin: Url;
  github: Url;
  githubUsername: Url;
  email: Url;
  calendly: Url;
  resume: Url;
  viewAllExperience: Url;
  companies: Record<"chaindox" | "mitraProdin" | "megatha", Url>;
  projects: Record<"nekotip" | "multos" | "pfm" | "bbw", Url>;
};

export const links: Links = {
  x: null,
  linkedin: null,
  github: null,
  githubUsername: null,
  email: null,
  calendly: null,
  resume: null,
  viewAllExperience: null,
  companies: { chaindox: null, mitraProdin: null, megatha: null },
  projects: { nekotip: null, multos: null, pfm: null, bbw: null },
};

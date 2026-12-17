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
  x: "https://x.com/trahwidhioxtan",
  linkedin: "https://www.linkedin.com/in/trahwidhi-oxtan/",
  github: "https://github.com/Scarzerolab",
  githubUsername: "Scarzerolab",
  email: "trahwidhi.oxtan17@gmail.com",
  calendly: "https://calendly.com/trahwidhi-oxtan17/new-meeting",
  resume: null,
  viewAllExperience: null,
  companies: {
    chaindox: "https://chaindox.com/",
    mitraProdin: "https://mitraprodin.com/id/",
    megatha: "https://www.megatha.my.id/",
  },
  projects: {
    nekotip: "https://4eamd-wiaaa-aaaal-artgq-cai.icp0.io",
    multos: "https://multos.vercel.app/",
    pfm: "https://github.com/Scarzerolab/pencatatan_keuangan",
    bbw: "https://baliblockchainweeks.com/",
  },
};

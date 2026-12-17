import type { Links } from "./links";

type Experience = {
  id: keyof Links["companies"];
  company: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  tech: string[];
  bullets: string[];
};

type Project = {
  id: keyof Links["projects"];
  title: string;
  body: string;
  stack: string[];
  image: string;
  linkKind: "web" | "github";
};

export const site = {
  profile: {
    nameLines: ["Putu Gde", "Trahwidhi"],
    role: "Fullstack Developer",
    bio: "I make sure your application is production-ready, and I take ownership of everything that happens to it.",
    tools: [
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "Bun", icon: "/icons/bun.svg" },
      { name: "Hono", icon: "/icons/hono.svg" },
      { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
      { name: "Redis", icon: "/icons/redis.svg" },
      { name: "Rust", icon: "/icons/rust.svg" },
      { name: "Laravel", icon: "/icons/laravel.svg" },
    ],
    workingHours: "Working hours: Singapore (UTC+8)",
    highlights: [
      { icon: "🏆", text: "2nd place, Internet Computer Hackathon 8.0 · ICP HUB Indonesia, 2024" },
      { icon: "🎓", text: "Solidity & Ethereum Bootcamp · PBA Labs, 2025" },
      { icon: "📜", text: "Certificate of Participation, Web Design Competition · Mediatech, 2024" },
    ],
  },
  experience: [
    {
      id: "chaindox",
      company: "ChainDoX",
      role: "Software Engineer",
      period: "Aug 2025 – Present",
      location: "Remote",
      logo: "/images/logo-chaindox.webp",
      tech: [
        "Solidity", "TypeScript", "Bun", "Hono", "Next.js", "PostgreSQL", "XDC Blockchain",
        "TradeTrust", "Smart Contracts", "RPC Node Management", "Nginx", "Certbot", "Docker", "AWS", "Claude Code",
      ],
      bullets: [
        "Integrated the **TradeTrust token registry** smart contract into the ChainDoX platform for electronic document verification and transfer restrictions.",
        "Set up an **independent XDC RPC production node**, cutting RPC costs by about **80%** compared with third-party RPC services.",
      ],
    },
    {
      id: "mitraProdin",
      company: "Mitra Prodin",
      role: "Blockchain Developer",
      period: "Mar 2025 – May 2025",
      location: "Mitra Prodin HQ, Bali",
      logo: "/images/logo-mitra-prodin.webp",
      tech: ["Python", "FastAPI", "TypeScript", "React", "Solidity", "NFT Development", "API Integration"],
      bullets: [
        "Built the **NFT smart contract** and its supporting **Python backend** for the Jiwa Rolling project, covering 90% of the two assigned components: smart contract development and backend integration.",
      ],
    },
    {
      id: "megatha",
      company: "Megatha Tech & Web3",
      role: "Website Developer",
      period: "Aug 2024 – Feb 2025",
      location: "Remote",
      logo: "/images/logo-megatha.webp",
      tech: ["WordPress", "HTML", "CSS", "JavaScript", "React", "Shopify", "Hydrogen", "Responsive Design"],
      bullets: [
        "Contributed to 85% of the three main stages of the website workflow: **initial development, revisions and final publication**.",
      ],
    },
  ] satisfies Experience[],
  competencies: [
    { icon: "◇", title: "Fullstack Development", body: "Frontend to database: Next.js and React on top of Bun, Hono, Laravel and Postgres." },
    { icon: "{ }", title: "Backend Engineering", body: "Fast, typed APIs with clear contracts, caching with Redis and solid error handling." },
    { icon: "▦", title: "System Design & Architecture", body: "Systems shaped around real load, failure modes and the team that runs them." },
    { icon: "✦", title: "AI-Native & Agentic Development", body: "Building with Claude Code and AI agents, and shipping AI features into products." },
    { icon: "⇢", title: "Forward Deployed Engineering", body: "Embedding with a client's team to ship the integration that actually gets used." },
    { icon: "⛓", title: "Blockchain Development", body: "Solidity smart contracts, NFTs and the backends that talk to them." },
    { icon: "⌬", title: "Blockchain Infrastructure", body: "Running production XDC RPC nodes: setup, security and cost control." },
    { icon: "▤", title: "TradeTrust & Digital Trade Docs", body: "Verifiable, transferable electronic trade documents on the TradeTrust framework." },
    { icon: "☁", title: "DevOps & Cloud Deployment", body: "Docker, Nginx, SSL and AWS: getting apps live and keeping them live." },
    { icon: "◎", title: "Tech Education & Community", body: "Teaching developers and leading tech community sessions." },
  ],
  projects: [
    {
      id: "nekotip",
      title: "NekoTip",
      body: "Blockchain platform for digital donations and exclusive content, built on the Internet Computer (ICP).",
      stack: ["Next.js", "TypeScript", "Tailwind", "Motoko", "ICP", "Docker", "WSL"],
      image: "/images/project-nekotip.webp",
      linkKind: "web",
    },
    {
      id: "multos",
      title: "Multos",
      body: "dApp that distributes tokens to thousands of wallets in one transaction on the Aptos blockchain.",
      stack: ["TypeScript", "Next.js", "Tailwind", "Move", "Aptos SDK", "Petra Wallet", "Vercel"],
      image: "/images/project-multos.webp",
      linkKind: "web",
    },
    {
      id: "pfm",
      title: "Personal Finance Manager",
      body: "Reads receipts with OCR, budgets by category and shows a monthly dashboard to make expense tracking simple.",
      stack: ["TypeScript", "Next.js", "Tailwind", "Tesseract OCR", "Docker", "Claude Code"],
      image: "/images/project-pfm.webp",
      linkKind: "github",
    },
    {
      id: "bbw",
      title: "Bali Blockchain Weeks",
      body: "Official event website for Bali Blockchain Weeks, presenting event info and promoting the Web3 community.",
      stack: ["TypeScript", "Next.js", "Tailwind", "Google Analytics", "Hostinger"],
      image: "/images/project-bbw.webp",
      linkKind: "web",
    },
  ] satisfies Project[],
  about: {
    paragraphs: [
      "I'm a software engineer with 2+ years across blockchain, fullstack and backend work at ChainDoX, Mitra Prodin and Megatha Tech & Web3. At ChainDoX I'm building an electronic trade document platform: I integrated the TradeTrust Token Registry and set up our own XDC RPC production node, cutting RPC costs by about 80%.",
      "I'm studying Information Technology at ITB STIKOM Bali and build blockchain projects on the side, including NekoTip (2nd place, ICP Hackathon 8.0), Leafty (Lisk Spark Grant recipient) and Multos. As Official Lead Builder at BLOCKDEV Bali, I teach weekly AI and blockchain classes, and I ran an Agentic Development Environment (Orca) workshop at Bali Digifest 2026.",
    ],
    facts: [
      { value: "2+ yrs", label: "in software engineering" },
      { value: "~80%", label: "RPC cost cut at ChainDoX" },
      { value: "2nd", label: "place, ICP Hackathon 8.0" },
      { value: "Weekly", label: "classes at BLOCKDEV Bali" },
    ],
  },
  contact: {
    title: "Make your app production-ready",
    subtitle: "I cost less than your app crashing.",
    embedLabel: "Calendly · 30 min call · Singapore time (UTC+8)",
  },
};

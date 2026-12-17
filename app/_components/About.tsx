import { site } from "@/content/site";
import GitHubCard from "./GitHubCard";

export default function About() {
  const { paragraphs, facts } = site.about;
  return (
    <section id="about" className="flex scroll-mt-28 flex-col gap-6">
      <h2 className="text-[26px] leading-[31px] font-bold tracking-[-0.02em] text-ink">About me</h2>
      <div className="flex flex-col gap-3.5">
        {paragraphs.map((p) => (
          <p key={p} className="text-base leading-[26px] text-body">
            {p}
          </p>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.value} className="flex flex-col gap-0.5">
            <p className="text-2xl leading-[29px] font-extrabold tracking-[-0.02em] text-ink">{f.value}</p>
            <p className="text-[13px] leading-4 text-muted">{f.label}</p>
          </li>
        ))}
      </ul>
      <GitHubCard />
    </section>
  );
}

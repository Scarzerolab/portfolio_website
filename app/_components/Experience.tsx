import { links } from "@/content/links";
import { site } from "@/content/site";
import ExperienceItem from "./ExperienceItem";

export default function Experience() {
  return (
    <section id="work" className="flex scroll-mt-28 flex-col gap-7">
      <h2 className="text-[26px] leading-[31px] font-bold tracking-[-0.02em] text-ink">Experience</h2>
      <ul className="flex flex-col gap-7">
        {site.experience.map((item) => (
          <li key={item.id} className="border-t border-line pt-7 first:border-t-0 first:pt-0">
            <ExperienceItem item={item} href={links.companies[item.id]} />
          </li>
        ))}
      </ul>
      {links.viewAllExperience && (
        <a href={links.viewAllExperience} target="_blank" rel="noopener noreferrer" className="self-start text-[15px] leading-[18px] font-semibold text-ink">
          View all experience →
        </a>
      )}
    </section>
  );
}

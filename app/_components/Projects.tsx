import Image from "next/image";
import type { ComponentProps } from "react";
import { links } from "@/content/links";
import { site } from "@/content/site";

// this should be view details but for now make it view projects and for the future back view details with "blog" kinda page with the list of what i do and the tech stack and the problem it solve
const projectLinkLabel = "View project";

function ProjectLink({ href, ...props }: ComponentProps<"a">) {
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" {...props} /> : <span {...props} />;
}

export default function Projects() {
  return (
    <section id="projects" className="flex scroll-mt-28 flex-col gap-7">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[26px] leading-[31px] font-bold tracking-[-0.02em] text-ink">Projects</h2>
        <p className="text-[15px] leading-[18px] text-muted">Things I&apos;ve built and shipped.</p>
      </div>
      <ul className="grid items-start gap-6 lg:grid-cols-2">
        {site.projects.map((p) => {
          const href = links.projects[p.id] ?? undefined;
          return (
            <li
              key={p.id}
              className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="px-2 pt-2">
                <div className="flex h-[200px] items-end justify-center overflow-hidden rounded-xl bg-ink pt-5">
                  <Image
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    width={688}
                    height={360}
                    sizes="(min-width: 1024px) 344px, 100vw"
                    className="h-[180px] w-[calc(100%-26px)] rounded-t-[10px] bg-[#2a2a2c] object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-3.5 p-5">
                <div className="flex items-center gap-2">
                  <h3 className="flex-1 text-lg leading-[22px] font-bold text-ink">{p.title}</h3>
                  <ProjectLink
                    href={href}
                    aria-label={href ? `${p.title} ${p.linkKind === "github" ? "repository" : "website"}` : undefined}
                    aria-hidden={href ? undefined : true}
                    className="text-[13px] leading-4 font-semibold text-muted"
                  >
                    {p.linkKind === "github" ? "GH" : "🌐"}
                  </ProjectLink>
                </div>
                <p className="text-sm leading-[1.55] text-muted">{p.body}</p>
                <div className="flex flex-col gap-2">
                  <p className="text-[11px] leading-[13px] font-semibold tracking-[0.08em] text-faint uppercase">Stack</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-line bg-surface px-2 py-[5px] text-[11px] leading-[13px] font-semibold text-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-end">
                  <ProjectLink
                    href={href}
                    aria-label={href ? `${projectLinkLabel}: ${p.title}` : undefined}
                    className="text-sm leading-[17px] font-semibold text-muted"
                  >
                    {projectLinkLabel} →
                  </ProjectLink>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

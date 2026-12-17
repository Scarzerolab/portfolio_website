import Image from "next/image";
import type { ComponentProps } from "react";
import { links } from "@/content/links";
import { site } from "@/content/site";

function MaybeLink({ href, ...props }: ComponentProps<"a">) {
  return href ? <a href={href} {...props} /> : <span {...props} />;
}

const socials = [
  { label: "X", name: "X", href: links.x },
  { label: "LinkedIn", name: "in", href: links.linkedin },
  { label: "GitHub", name: "GH", href: links.github },
  { label: "Email", name: "@", href: links.email && `mailto:${links.email}` },
];

export default function LeftColumn() {
  const { profile } = site;
  return (
    <aside className="flex flex-col gap-[26px] lg:sticky lg:top-[120px] lg:self-start">
      <Image
        src="/images/photo.webp"
        alt={profile.nameLines.join(" ")}
        width={200}
        height={240}
        preload
        className="h-[240px] w-[200px] rounded-3xl bg-surface object-cover"
      />
      <div className="flex flex-col gap-3">
        <h1 className="text-[52px] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink">
          {profile.nameLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="text-xl leading-6 font-medium text-muted">{profile.role}</p>
      </div>
      <p className="text-[17px] leading-[1.6] text-body">{profile.bio}</p>
      <ul className="flex flex-wrap gap-2">
        {profile.tools.map((tool) => (
          <li
            key={tool.name}
            className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-[5px] text-[13px] leading-4 font-medium text-ink"
          >
            <span
              aria-hidden
              className="size-3.5 rounded"
              style={{ backgroundColor: tool.color }}
            />
            {tool.name}
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-sm leading-[17px] font-medium text-body">
        <span className="size-2 rounded-full bg-live" />
        {profile.workingHours}
      </p>
      <div className="flex items-start gap-2.5 text-[15px] leading-[18px]">
        <a
          href="#contact"
          className="rounded-full bg-ink px-[22px] py-3 font-semibold text-white"
        >
          Book a call
        </a>
        <MaybeLink
          href={links.resume ?? undefined}
          download={links.resume ? "" : undefined}
          className="flex items-center gap-2 rounded-full border border-[#d9d9d9] bg-white px-[22px] py-3 font-semibold text-ink"
        >
          <span className="font-medium">↓</span>Resume
        </MaybeLink>
      </div>
      <section className="flex flex-col gap-2">
        <h2 className="text-[11px] leading-[13px] font-semibold tracking-[0.08em] text-faint uppercase">
          Highlights
        </h2>
        {profile.highlights.map((h) => (
          <p key={h.text} className="flex gap-2 text-[13px] leading-[1.45] text-muted">
            <span aria-hidden className="font-semibold text-ink">
              {h.icon}
            </span>
            {h.text}
          </p>
        ))}
      </section>
      <div className="flex gap-2.5">
        {socials.map((s) => (
          <MaybeLink
            key={s.label}
            href={s.href ?? undefined}
            aria-label={s.label}
            className="flex size-10 items-center justify-center rounded-[10px] border border-line bg-white text-[13px] font-semibold text-ink"
          >
            {s.name}
          </MaybeLink>
        ))}
      </div>
    </aside>
  );
}

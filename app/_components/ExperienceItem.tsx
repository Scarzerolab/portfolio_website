"use client";

import Image from "next/image";
import { useState } from "react";
import { parseEmphasis } from "@/content/emphasis";
import type { site } from "@/content/site";

type Item = (typeof site)["experience"][number];

export default function ExperienceItem({ item, href }: { item: Item; href: string | null }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 md:flex-nowrap">
        <Image src={item.logo} alt="" width={52} height={52} className="size-[52px] shrink-0 rounded-xl" />
        <div className="flex min-w-[150px] flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg leading-[22px] font-bold text-ink">{item.company}</h3>
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.company} website`}
                className="text-sm leading-[17px] font-medium text-faint"
              >
                ↗
              </a>
            )}
            <button
              type="button"
              aria-expanded={open}
              aria-label={`Toggle ${item.company} details`}
              onClick={() => setOpen(!open)}
              className={`text-sm leading-[17px] font-medium text-faint transition-transform duration-300 motion-reduce:transition-none ${open ? "" : "rotate-180"}`}
            >
              ⌃
            </button>
          </div>
          <p className="text-[15px] leading-[18px] text-muted">{item.role}</p>
        </div>
        <div className="flex w-full flex-col gap-1 text-sm leading-[17px] md:w-[200px] md:shrink-0 md:text-right">
          <p className="font-medium text-body">{item.period}</p>
          <p className="text-muted">{item.location}</p>
        </div>
      </div>
      {open && (
        <>
          <div className="flex flex-col gap-2.5">
            <p className="text-[13px] leading-4 font-semibold text-body">Technologies & tools</p>
            <ul className="flex flex-wrap gap-2">
              {item.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-lg border border-line bg-surface px-2.5 py-[5px] text-[13px] leading-4 font-medium text-ink"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-col gap-2">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2.5 text-[15px]">
                <span aria-hidden className="leading-[18px] font-bold text-faint">
                  •
                </span>
                <span className="leading-[1.6] text-body">
                  {parseEmphasis(bullet).map((run, i) =>
                    run.bold ? (
                      <strong key={i} className="font-semibold text-ink">
                        {run.text}
                      </strong>
                    ) : (
                      run.text
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

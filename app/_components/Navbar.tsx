"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SearchEntry } from "@/lib/search";
import SearchDialog from "./SearchDialog";

const links = [
  ["Work", "#work"],
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

const onScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
const never = () => () => {};

export default function Navbar({ entries }: { entries: SearchEntry[] }) {
  const shrunk = useSyncExternalStore(onScroll, () => window.scrollY > 80, () => false);
  const isMac = useSyncExternalStore(never, () => /Mac/i.test(navigator.platform), () => true);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-6 z-40 flex justify-center px-5">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full items-center justify-between rounded-[20px] border border-line bg-white/85 px-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur transition-all duration-500 ease-spring motion-reduce:transition-none ${
            shrunk ? "max-w-[760px] py-2.5" : "max-w-[1200px] py-3.5"
          }`}
        >
          <div className="flex items-center gap-10">
            <a href="#top" className="flex items-center gap-2.5 text-[17px] leading-[21px] font-bold tracking-[-0.01em] text-ink">
              <Image src="/images/avatar.webp" alt="" width={32} height={32} className="size-8 rounded-full bg-surface" />
              Trahwidhi
            </a>
            <ul className="hidden gap-7 text-[15px] leading-[18px] font-medium text-muted md:flex">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <button
            ref={trigger}
            type="button"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => setOpen(true)}
            className="flex items-center gap-3.5 rounded-[10px] border border-line bg-surface py-2 pr-3 pl-3.5 text-sm leading-[17px] text-muted"
          >
            Search
            <kbd className="font-sans text-[13px] leading-4 font-semibold text-ink">{isMac ? "⌘ K" : "Ctrl K"}</kbd>
          </button>
        </nav>
      </div>
      <SearchDialog
        entries={entries}
        open={open}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
      />
    </>
  );
}

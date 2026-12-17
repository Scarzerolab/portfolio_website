"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { stickyTop } from "@/lib/sticky";

export default function StickyColumn({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.top = `${stickyTop(window.innerHeight, el.offsetHeight)}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside ref={ref} className="flex flex-col gap-[26px] lg:sticky lg:self-start">
      {children}
    </aside>
  );
}

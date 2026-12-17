"use client";

import { useEffect, useRef, useState } from "react";
import { filterEntries, type SearchEntry } from "@/lib/search";

type Props = { entries: SearchEntry[]; open: boolean; onClose: () => void };

export default function SearchDialog({ entries, open, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = filterEntries(entries, query);
  const current = Math.min(active, results.length - 1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const choose = (entry: SearchEntry) => {
    dialogRef.current?.close();
    location.hash = entry.href;
    document.querySelector(entry.href)?.scrollIntoView();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = Math.max(0, Math.min(results.length - 1, current + step));
      setActive(next);
      document.getElementById(`search-option-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[current]) {
      e.preventDefault();
      choose(results[current]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search"
      onClose={() => {
        setQuery("");
        setActive(0);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto mt-[15vh] w-[min(560px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-line bg-white p-0 text-body shadow-[0_24px_64px_rgba(0,0,0,0.18)] backdrop:bg-black/30"
    >
      <input
        autoFocus
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls="search-results"
        aria-activedescendant={results[current] ? `search-option-${current}` : undefined}
        aria-label="Search the site"
        placeholder="Search sections, experience, projects…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        className="w-full border-b border-line px-5 py-4 text-[15px] text-ink outline-none placeholder:text-faint"
      />
      <ul id="search-results" role="listbox" className="max-h-[320px] overflow-y-auto p-2">
        {results.length === 0 && <li role="presentation" className="px-3 py-6 text-center text-sm text-muted">No results</li>}
        {results.map((entry, i) => (
          <li
            key={`${entry.group}-${entry.href}-${entry.label}`}
            id={`search-option-${i}`}
            role="option"
            aria-selected={i === current}
            onClick={() => choose(entry)}
            onMouseMove={() => setActive(i)}
            className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[15px] text-ink ${i === current ? "bg-surface" : ""}`}
          >
            {entry.label}
            <span className="text-xs text-faint">{entry.group}</span>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

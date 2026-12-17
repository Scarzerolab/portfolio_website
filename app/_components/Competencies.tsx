import { site } from "@/content/site";

export default function Competencies() {
  return (
    <section id="competencies" className="flex scroll-mt-28 flex-col gap-7">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[26px] leading-[31px] font-bold tracking-[-0.02em] text-ink">Core competencies</h2>
        <p className="text-[15px] leading-[18px] text-muted">What I bring to a team, from the first commit to production.</p>
      </div>
      <ul className="grid gap-4 lg:grid-cols-2">
        {site.competencies.map((c) => (
          <li key={c.title} className="flex gap-3.5 rounded-2xl border border-line bg-white p-5">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface text-[15px] leading-[18px] font-semibold text-ink"
            >
              {c.icon}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-[15px] leading-[18px] font-bold text-ink">{c.title}</h3>
              <p className="text-[13px] leading-[1.5] text-muted">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

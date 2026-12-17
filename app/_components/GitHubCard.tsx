import { cacheLife } from "next/cache";
import { links } from "@/content/links";
import { getContributions } from "@/lib/github";

const levelColor = ["bg-[#ededed]", "bg-[#d4d4d8]", "bg-[#a1a1aa]", "bg-[#52525b]", "bg-ink"];

export default async function GitHubCard() {
  "use cache";

  const username = links.githubUsername;
  const data = username ? await getContributions(username) : null;
  if (username && !data) {
    cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  } else {
    cacheLife("hours");
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6">
      {username && data ? (
        <>
          <div className="flex items-center gap-2">
            <h3 className="flex-1 text-base leading-[19px] font-bold text-ink">GitHub activity</h3>
            <p className="text-[13px] leading-4 text-muted">{data.total} contributions in the last year</p>
          </div>
          <div className="overflow-x-auto">
            <div className="flex w-max gap-[3px]">
              {data.weeks.map((week, w) => (
                <div key={w} className="flex flex-col gap-[3px]">
                  {week.map((level, d) => (
                    <span key={d} aria-hidden className={`size-[11px] rounded-[3px] ${levelColor[level] ?? levelColor[0]}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] leading-4 font-semibold text-ink"
            >
              @{username} ↗
            </a>
            <div aria-hidden className="flex items-center gap-1 text-xs leading-[15px] text-muted">
              Less
              {levelColor.map((c) => (
                <span key={c} className={`size-[11px] rounded-[3px] ${c}`} />
              ))}
              More
            </div>
          </div>
        </>
      ) : (
        <p className="text-sm leading-[17px] text-muted">GitHub activity unavailable</p>
      )}
    </div>
  );
}

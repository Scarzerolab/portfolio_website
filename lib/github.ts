export type Contributions = { total: number; weeks: number[][] };

type Day = { date: string; level: number };

export function shapeContributions(json: unknown): Contributions {
  const body = json as { total?: { lastYear?: unknown }; contributions?: unknown } | null;
  const total = body?.total?.lastYear;
  const days = body?.contributions;
  if (typeof total !== "number" || !Array.isArray(days)) throw new Error("unexpected response");
  const weeks: number[][] = [];
  for (const day of days as Day[]) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 || weeks.length === 0) weeks.push(Array(7).fill(0));
    weeks[weeks.length - 1][weekday] = day.level;
  }
  return { total, weeks };
}

export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`);
    if (!res.ok) return null;
    return shapeContributions(await res.json());
  } catch {
    return null;
  }
}

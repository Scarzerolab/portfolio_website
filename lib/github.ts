export type Contributions = { total: number; weeks: number[][] };

const isDay = (d: unknown): d is { date: string; level: number } => {
  const day = d as { date?: unknown; level?: unknown } | null;
  return (
    typeof day?.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
    !Number.isNaN(Date.parse(day.date)) &&
    typeof day.level === "number" &&
    Number.isFinite(day.level)
  );
};

export function shapeContributions(json: unknown): Contributions {
  const body = json as { total?: { lastYear?: unknown }; contributions?: unknown } | null;
  const total = body?.total?.lastYear;
  const days = body?.contributions;
  if (typeof total !== "number" || !Array.isArray(days) || !days.every(isDay)) {
    throw new Error("unexpected response");
  }
  const weeks: number[][] = [];
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 || weeks.length === 0) weeks.push(Array(7).fill(0));
    weeks[weeks.length - 1][weekday] = Math.min(4, Math.max(0, day.level));
  }
  return { total, weeks };
}

export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return shapeContributions(await res.json());
  } catch {
    return null;
  }
}

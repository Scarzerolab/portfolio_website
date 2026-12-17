import { afterEach, expect, mock, test } from "bun:test";
import { getContributions, shapeContributions } from "./github";

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

test("shapes days into 7-day weeks", () => {
  const contributions = Array.from({ length: 14 }, (_, i) => ({ date: `2026-01-${String(i + 4).padStart(2, "0")}`, count: i, level: i % 5 }));
  const r = shapeContributions({ total: { lastYear: 412 }, contributions });
  expect(r.total).toBe(412);
  expect(r.weeks).toHaveLength(2);
  expect(r.weeks[0]).toEqual([0, 1, 2, 3, 4, 0, 1]);
});

test("pads a partial first week so rows stay Sunday-first", () => {
  const contributions = [
    { date: "2026-01-07", count: 1, level: 1 },
    { date: "2026-01-08", count: 2, level: 2 },
    { date: "2026-01-11", count: 4, level: 4 },
    { date: "2026-01-12", count: 3, level: 3 },
  ];
  const r = shapeContributions({ total: { lastYear: 10 }, contributions });
  expect(r.weeks).toEqual([[0, 0, 0, 1, 2, 0, 0], [4, 3, 0, 0, 0, 0, 0]]);
});

test("returns null on non-200", async () => {
  globalThis.fetch = mock(async () => new Response("rate limited", { status: 429 })) as typeof fetch;
  expect(await getContributions("someone")).toBeNull();
});

test("returns null on malformed body", async () => {
  globalThis.fetch = mock(async () => new Response(JSON.stringify({ nope: true }), { status: 200 })) as typeof fetch;
  expect(await getContributions("someone")).toBeNull();
});

test("returns null on network error", async () => {
  globalThis.fetch = mock(async () => { throw new Error("offline"); }) as typeof fetch;
  expect(await getContributions("someone")).toBeNull();
});

test("returns null when a day has an invalid date", async () => {
  const body = { total: { lastYear: 1 }, contributions: [{ date: "bad", count: 1, level: 1 }] };
  globalThis.fetch = mock(async () => new Response(JSON.stringify(body), { status: 200 })) as typeof fetch;
  expect(await getContributions("someone")).toBeNull();
});

test("returns null when a level is not a number", async () => {
  const body = { total: { lastYear: 1 }, contributions: [{ date: "2026-01-04", count: 1, level: "high" }] };
  globalThis.fetch = mock(async () => new Response(JSON.stringify(body), { status: 200 })) as typeof fetch;
  expect(await getContributions("someone")).toBeNull();
});

test("clamps levels into 0..4", () => {
  const contributions = [
    { date: "2026-01-04", count: 1, level: 9 },
    { date: "2026-01-05", count: 1, level: -3 },
  ];
  expect(shapeContributions({ total: { lastYear: 2 }, contributions }).weeks).toEqual([[4, 0, 0, 0, 0, 0, 0]]);
});

test("aborts a request that hangs", async () => {
  let signal: AbortSignal | null | undefined;
  globalThis.fetch = mock(async (_url: unknown, init?: RequestInit) => {
    signal = init?.signal;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  await getContributions("someone");
  expect(signal).toBeInstanceOf(AbortSignal);
});

import { expect, test } from "bun:test";
import { filterEntries, searchEntries } from "./search";
import { site } from "../content/site";

const entries = searchEntries(site);
test("matches case-insensitively", () => {
  expect(filterEntries(entries, "neko").map(e => e.label)).toEqual(["NekoTip"]);
});
test("empty query returns everything", () => {
  expect(filterEntries(entries, "  ")).toHaveLength(entries.length);
});
test("no match returns []", () => {
  expect(filterEntries(entries, "zzzz")).toEqual([]);
});

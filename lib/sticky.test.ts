import { expect, test } from "bun:test";
import { stickyTop } from "./sticky";
test("tall viewport keeps the designed 120px", () => { expect(stickyTop(1200, 978)).toBe(120); });
test("short viewport goes negative so the bottom stays reachable", () => { expect(stickyTop(900, 978)).toBe(-102); });

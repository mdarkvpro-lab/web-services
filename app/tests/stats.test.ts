import { describe, it, expect } from "vitest";
import { computeStats } from "@/lib/stats";
import type { Request } from "@/lib/sites";

const NOW = Date.parse("2026-12-19T12:00:00Z");
const r = (daysAgo: number, o: Partial<Request> = {}): Request => ({ id: `${daysAgo}-${Math.random()}`, createdAt: new Date(NOW - daysAgo * 86_400_000).toISOString(),
  template: "agency", name: "x", tagline: "", about: "", services: [], phone: "+212612345678", address: "", status: "new", ...o });

describe("computeStats", () => {
  it("empty list", () => {
    const s = computeStats([], NOW);
    expect(s.total).toBe(0); expect(s.publishedRate).toBe(0); expect(s.daily).toHaveLength(14); expect(s.daily.every((d) => d.n === 0)).toBe(true);
  });
  it("weeks, statuses, templates", () => {
    const s = computeStats([r(0), r(1, { status: "published" }), r(8, { template: "shop" }), r(20, { status: "hidden", template: "shop" })], NOW);
    expect([s.thisWeek, s.lastWeek, s.total]).toEqual([2, 1, 4]);
    expect(s.byStatus).toEqual({ new: 2, published: 1, hidden: 1 });
    expect(s.byTemplate[0]).toEqual({ id: "agency", n: 2 });
    expect(s.publishedRate).toBe(0.25);
  });
  it("daily ends today and counts the right days", () => {
    const s = computeStats([r(0), r(0), r(13), r(14)], NOW);
    expect(s.daily.at(-1)).toEqual({ day: "2026-12-19", n: 2 });
    expect(s.daily[0]).toEqual({ day: "2026-12-06", n: 1 });
  });
  it("waiting = new requests, oldest first", () => {
    const s = computeStats([r(1, { name: "b" }), r(3, { name: "a" }), r(2, { status: "published" })], NOW);
    expect(s.waiting.map((x) => x.name)).toEqual(["a", "b"]);
  });
});

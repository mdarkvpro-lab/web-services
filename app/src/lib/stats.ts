// Numbers for the admin dashboard, computed from the requests list. Pure, so it is tested.
import type { Request, TemplateId } from "./sites";

const DAY = 86_400_000;
const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);

export type Stats = {
  total: number; thisWeek: number; lastWeek: number;
  byStatus: Record<Request["status"], number>;
  byTemplate: { id: TemplateId; n: number }[];
  daily: { day: string; n: number }[];          // oldest first, `days` entries, zeros included
  publishedRate: number;                       // 0..1 of all requests
  waiting: Request[];                          // new requests, oldest first: the work to do
};

export function computeStats(rs: Request[], now = Date.now(), days = 14): Stats {
  const t = (r: Request) => Date.parse(r.createdAt);
  const thisWeek = rs.filter((r) => now - t(r) < 7 * DAY).length;
  const lastWeek = rs.filter((r) => now - t(r) >= 7 * DAY && now - t(r) < 14 * DAY).length;
  const byStatus = { new: 0, published: 0, hidden: 0 };
  const tpl = new Map<TemplateId, number>();
  const perDay = new Map<string, number>();
  for (const r of rs) {
    byStatus[r.status]++;
    tpl.set(r.template, (tpl.get(r.template) ?? 0) + 1);
    perDay.set(dayKey(t(r)), (perDay.get(dayKey(t(r))) ?? 0) + 1);
  }
  const daily = Array.from({ length: days }, (_, i) => { const d = dayKey(now - (days - 1 - i) * DAY); return { day: d, n: perDay.get(d) ?? 0 }; });
  const order: TemplateId[] = ["agency", "restaurant", "clinic", "shop"];
  return {
    total: rs.length, thisWeek, lastWeek, byStatus,
    byTemplate: order.map((id) => ({ id, n: tpl.get(id) ?? 0 })).sort((a, b) => b.n - a.n),
    daily,
    publishedRate: rs.length ? byStatus.published / rs.length : 0,
    waiting: rs.filter((r) => r.status === "new").sort((a, b) => t(a) - t(b)),
  };
}

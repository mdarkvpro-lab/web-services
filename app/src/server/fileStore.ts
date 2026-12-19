// Local development and tests: JSON files, atomic writes, one writer at a time.
import { promises as fs } from "node:fs";
import path from "node:path";
import { slugify, uniqueSlug, type Request } from "@/lib/sites";
import type { Store } from "./store";

type ErrorRow = { at: string; where: string; message: string };

export function fileStore(dir: string): Store {
  const file = (n: string) => path.join(dir, n);
  let chain: Promise<unknown> = Promise.resolve();
  const serial = <T>(fn: () => Promise<T>): Promise<T> => { const p = chain.then(fn, fn); chain = p.catch(() => {}); return p; };

  async function read<T>(n: string, empty: T): Promise<T> {
    try { return JSON.parse(await fs.readFile(file(n), "utf8")); } catch { return empty; }
  }
  async function write(n: string, v: unknown) {
    await fs.mkdir(dir, { recursive: true });
    const tmp = `${file(n)}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(v, null, 2));
    await fs.rename(tmp, file(n));
  }
  const all = () => read<Request[]>("requests.json", []);

  return {
    kind: "file",
    async ping() { await fs.mkdir(dir, { recursive: true }); },
    addRequest: (r, ip) => serial(async () => {
      const rs = await all();
      const req: Request = { ...r, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "new", ip };
      rs.push(req); await write("requests.json", rs); return req;
    }),
    async listRequests() { return (await all()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); },
    async getRequest(id) { return (await all()).find((r) => r.id === id) ?? null; },
    updateRequest: (id, patch) => serial(async () => {
      const rs = await all(); const r = rs.find((x) => x.id === id);
      if (!r) return null;
      Object.assign(r, patch); await write("requests.json", rs); return r;
    }),
    publish: (id) => serial(async () => {
      const rs = await all(); const r = rs.find((x) => x.id === id);
      if (!r) throw new Error("not found");
      if (!r.slug) r.slug = uniqueSlug(slugify(r.name), new Set(rs.map((x) => x.slug).filter(Boolean) as string[]));
      r.status = "published"; await write("requests.json", rs); return r.slug;
    }),
    setHidden: (id, hidden) => serial(async () => {
      const rs = await all(); const r = rs.find((x) => x.id === id);
      if (!r) throw new Error("not found");
      r.status = hidden ? "hidden" : r.slug ? "published" : "new"; await write("requests.json", rs);
    }),
    async siteBySlug(slug) { return (await all()).find((r) => r.slug === slug && r.status === "published") ?? null; },
    async countRecentByIp(ip, sinceMs) {
      const since = Date.now() - sinceMs;
      return (await all()).filter((r) => r.ip === ip && Date.parse(r.createdAt) >= since).length;
    },
    logError: (where, message) => serial(async () => {
      const es = await read<ErrorRow[]>("errors.json", []);
      es.push({ at: new Date().toISOString(), where, message: message.slice(0, 2000) });
      await write("errors.json", es.slice(-500));
    }),
    async recentErrors(limit) { return (await read<ErrorRow[]>("errors.json", [])).slice(-limit).reverse(); },
  };
}

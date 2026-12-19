// Production: Supabase with the service-role key, server side only. RLS denies everyone else.
import { createClient } from "@supabase/supabase-js";
import { slugify, uniqueSlug, type Request } from "@/lib/sites";
import type { Store } from "./store";

type Row = { id: string; created_at: string; template: Request["template"]; name: string; tagline: string; about: string;
  services: string[]; phone: string; address: string; status: Request["status"]; slug: string | null; ip_hash: string | null };

const toReq = (r: Row): Request => ({ id: r.id, createdAt: r.created_at, template: r.template, name: r.name, tagline: r.tagline,
  about: r.about, services: r.services, phone: r.phone, address: r.address, status: r.status, slug: r.slug ?? undefined, ip: r.ip_hash ?? undefined });

export function supabaseStore(url: string, key: string): Store {
  const db = createClient(url, key, { auth: { persistSession: false } });
  const must = <T>({ data, error }: { data: T; error: { message: string } | null }) => { if (error) throw new Error(error.message); return data; };

  return {
    kind: "supabase",
    async ping() { must(await db.from("requests").select("id", { head: true, count: "exact" }).limit(1)); },
    async addRequest(r, ip) {
      const row = must(await db.from("requests").insert({ ...r, ip_hash: ip }).select().single()) as Row;
      return toReq(row);
    },
    async listRequests() { return (must(await db.from("requests").select("*").order("created_at", { ascending: false }).limit(500)) as Row[]).map(toReq); },
    async getRequest(id) { const d = must(await db.from("requests").select("*").eq("id", id).maybeSingle()) as Row | null; return d ? toReq(d) : null; },
    async updateRequest(id, patch) { const d = must(await db.from("requests").update(patch).eq("id", id).select().maybeSingle()) as Row | null; return d ? toReq(d) : null; },
    async publish(id) {
      const r = must(await db.from("requests").select("*").eq("id", id).single()) as Row;
      if (r.slug) { must(await db.from("requests").update({ status: "published" }).eq("id", id)); return r.slug; }
      const base = slugify(r.name);
      const taken = must(await db.from("requests").select("slug").like("slug", `${base}%`)) as { slug: string }[];
      const slug = uniqueSlug(base, new Set(taken.map((t) => t.slug)));
      must(await db.from("requests").update({ slug, status: "published" }).eq("id", id));  // unique index guards races
      return slug;
    },
    async setHidden(id, hidden) {
      const r = must(await db.from("requests").select("slug").eq("id", id).single()) as { slug: string | null };
      must(await db.from("requests").update({ status: hidden ? "hidden" : r.slug ? "published" : "new" }).eq("id", id));
    },
    async siteBySlug(slug) { const d = must(await db.from("requests").select("*").eq("slug", slug).eq("status", "published").maybeSingle()) as Row | null; return d ? toReq(d) : null; },
    async countRecentByIp(ip, sinceMs) {
      const { count, error } = await db.from("requests").select("id", { count: "exact", head: true }).eq("ip_hash", ip).gte("created_at", new Date(Date.now() - sinceMs).toISOString());
      if (error) throw new Error(error.message); return count ?? 0;
    },
    async logError(where, message) { await db.from("error_log").insert({ where_: where, message: message.slice(0, 2000) }); },
    async recentErrors(limit) {
      const d = must(await db.from("error_log").select("at, where_, message").order("at", { ascending: false }).limit(limit)) as { at: string; where_: string; message: string }[];
      return d.map((e) => ({ at: e.at, where: e.where_, message: e.message }));
    },
  };
}

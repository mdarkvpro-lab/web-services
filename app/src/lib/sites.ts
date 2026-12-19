// Test version: data lives in JSON files under data/. Supabase comes later.
import { promises as fs } from "node:fs";
import path from "node:path";

export const BRAND = "web.services"; // placeholder name
export const CONTACT_WHATSAPP = process.env.CONTACT_WHATSAPP ?? "212600000000";

export type TemplateId = "agency" | "restaurant" | "clinic" | "shop";
export const TEMPLATES: Record<TemplateId, { label: string; darija: string; hue: number; example: string }> = {
  agency: { label: "Agence de voyage", darija: "Agence dyal safar", hue: 205, example: "Omra, Hajj, voyages organisés" },
  restaurant: { label: "Restaurant / Café", darija: "Restaurant wla café", hue: 20, example: "Menu, horaires, réservation" },
  clinic: { label: "Cabinet", darija: "Cabinet (tbib, avocat...)", hue: 160, example: "Services, horaires, rendez-vous" },
  shop: { label: "Magasin", darija: "Magasin", hue: 280, example: "Produits, adresse, contact" },
};

export type Request = {
  id: string; createdAt: string; template: TemplateId; name: string; tagline: string;
  about: string; services: string[]; phone: string; address: string; status: "new" | "published"; slug?: string;
};

const DATA = path.join(process.cwd(), "data");
const file = (n: string) => path.join(DATA, n);

async function readAll(): Promise<Request[]> {
  try { return JSON.parse(await fs.readFile(file("requests.json"), "utf8")); } catch { return []; }
}
async function writeAll(rs: Request[]) {
  await fs.mkdir(DATA, { recursive: true });
  const tmp = file("requests.json.tmp");
  await fs.writeFile(tmp, JSON.stringify(rs, null, 2));
  await fs.rename(tmp, file("requests.json"));
}

export function isTemplate(t: string): t is TemplateId { return t in TEMPLATES; }

export function slugify(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "site";
}

// Moroccan numbers to +212, as in ma-phone.
export function normalisePhone(p: string): string | null {
  const d = p.replace(/[\s.\-()]/g, "");
  const m = d.match(/^(?:\+212|00212|0)([5-7]\d{8})$/);
  return m ? `+212${m[1]}` : null;
}

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

export function parseRequest(f: FormData): { ok: true; req: Omit<Request, "id" | "createdAt" | "status"> } | { ok: false; error: string } {
  const template = String(f.get("template"));
  if (!isTemplate(template)) return { ok: false, error: "Model ma kaynch." };
  const name = clean(f.get("name"), 60);
  if (!name) return { ok: false, error: "Kteb smiya dyal l-business." };
  const phone = normalisePhone(String(f.get("phone") ?? ""));
  if (!phone) return { ok: false, error: "Numéro ma s7i7ch (ex: 0612345678)." };
  const services = clean(f.get("services"), 600).split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 8);
  return { ok: true, req: { template, name, phone, services,
    tagline: clean(f.get("tagline"), 120), about: clean(f.get("about"), 800), address: clean(f.get("address"), 160) } };
}

export async function addRequest(r: Omit<Request, "id" | "createdAt" | "status">): Promise<Request> {
  const all = await readAll();
  const req: Request = { ...r, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "new" };
  all.push(req); await writeAll(all); return req;
}

export async function listRequests() { return (await readAll()).reverse(); }

export async function publish(id: string): Promise<string> {
  const all = await readAll();
  const r = all.find((x) => x.id === id);
  if (!r) throw new Error("not found");
  if (r.slug) return r.slug;
  const base = slugify(r.name);
  let slug = base, n = 2;
  while (all.some((x) => x.slug === slug)) slug = `${base}-${n++}`;
  r.slug = slug; r.status = "published"; await writeAll(all); return slug;
}

export async function siteBySlug(slug: string) { return (await readAll()).find((r) => r.slug === slug) ?? null; }

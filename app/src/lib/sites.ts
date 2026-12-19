// Pure rules shared by the public form, the admin and the tests. Storage is in src/server/.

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
  about: string; services: string[]; phone: string; address: string; status: "new" | "published" | "hidden"; slug?: string; ip?: string;
};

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

export function parseRequest(f: FormData): { ok: true; req: Omit<Request, "id" | "createdAt" | "status" | "slug" | "ip"> } | { ok: false; error: "template" | "name" | "phone" } {
  const template = String(f.get("template"));
  if (!isTemplate(template)) return { ok: false, error: "template" };
  const name = clean(f.get("name"), 60);
  if (!name) return { ok: false, error: "name" };
  const phone = normalisePhone(String(f.get("phone") ?? ""));
  if (!phone) return { ok: false, error: "phone" };
  const services = clean(f.get("services"), 600).split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 8);
  return { ok: true, req: { template, name, phone, services,
    tagline: clean(f.get("tagline"), 120), about: clean(f.get("about"), 800), address: clean(f.get("address"), 160) } };
}

export function uniqueSlug(base: string, taken: Set<string>): string {
  let slug = base, n = 2;
  while (taken.has(slug)) slug = `${base}-${n++}`;
  return slug;
}

export type NewRequest = Omit<Request, "id" | "createdAt" | "status" | "slug" | "ip">;
export type RequestPatch = Partial<Pick<Request, "name" | "tagline" | "about" | "services" | "phone" | "address" | "template">>;

// Admin edits go through the same rules as the public form.
export function parsePatch(f: FormData): { ok: true; patch: RequestPatch } | { ok: false; error: "template" | "name" | "phone" } {
  const r = parseRequest(f);
  return r.ok ? { ok: true, patch: r.req } : r;
}

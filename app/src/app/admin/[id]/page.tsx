import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/server/guard";
import { getStore } from "@/server/store";
import { TEMPLATES, BRAND } from "@/lib/sites";
import { DICT } from "@/i18n/dict";
import { save } from "../actions";

export default async function Edit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ e?: string; ok?: string }> }) {
  await requireAdmin();
  const { id } = await params; const { e, ok } = await searchParams;
  const r = await (await getStore()).getRequest(id);
  if (!r) notFound();
  const t = DICT.fr.form;
  const err = e && e in t.errors ? t.errors[e as keyof typeof t.errors] : null;
  return (
    <main className="formpage">
      <p><Link className="inline" href="/admin/demandes">← Demandes</Link></p>
      <h1>{r.name}</h1>
      {r.slug && <p className="sub"><a className="inline mono" href={`/s/${r.slug}`}>{r.slug}.{BRAND}</a></p>}
      {err && <p className="err" role="alert">{err}</p>}
      {ok && <p className="okmsg" role="status">Enregistré.</p>}
      <form action={save}>
        <input type="hidden" name="id" value={r.id} />
        <label>Modèle<select name="template" defaultValue={r.template}>{Object.entries(TEMPLATES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
        <label>{t.name}<input name="name" defaultValue={r.name} required maxLength={60} /></label>
        <label>{t.tagline}<input name="tagline" defaultValue={r.tagline} maxLength={120} /></label>
        <label>{t.about}<textarea name="about" rows={5} defaultValue={r.about} maxLength={800} /></label>
        <label>{t.services} <span className="hint">{t.servicesHint}</span><textarea name="services" rows={5} defaultValue={r.services.join("\n")} /></label>
        <label>{t.phone}<input name="phone" defaultValue={r.phone} required dir="ltr" /></label>
        <label>{t.address}<input name="address" defaultValue={r.address} maxLength={160} /></label>
        <div><button className="btn blue" type="submit">Enregistrer</button></div>
      </form>
    </main>
  );
}

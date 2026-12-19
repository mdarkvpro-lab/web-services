import { notFound, redirect } from "next/navigation";
import { TEMPLATES, isTemplate, parseRequest } from "@/lib/sites";
import { getStore } from "@/server/store";
import { clientIpHash, logError, LIMIT } from "@/server/guard";
import { DICT, isLang } from "@/i18n/dict";

async function submit(formData: FormData) {
  "use server";
  const lang = String(formData.get("lang"));
  const back = (code: string) => redirect(`/${lang}/start/${encodeURIComponent(String(formData.get("template")))}?e=${code}`);
  if (String(formData.get("website") ?? "") !== "") back("name");          // honeypot: bots fill every field
  const r = parseRequest(formData);
  if (!r.ok) back(r.error);
  let id: string;
  try {
    const store = await getStore();
    const ip = await clientIpHash();
    if ((await store.countRecentByIp(ip, LIMIT.windowMs)) >= LIMIT.requests) back("limit");
    id = (await store.addRequest((r as Extract<typeof r, { ok: true }>).req, ip)).id;
  } catch (e) {
    if (e && typeof e === "object" && "digest" in e) throw e;               // let redirect() through
    await logError("submit", e);
    back("server"); return;
  }
  redirect(`/${lang}/merci?id=${id}`);
}

export default async function Start({ params, searchParams }: { params: Promise<{ lang: string; template: string }>; searchParams: Promise<{ e?: string }> }) {
  const { lang, template } = await params; const { e } = await searchParams;
  if (!isLang(lang) || !isTemplate(template)) notFound();
  const t = DICT[lang].form;
  const err = e && e in t.errors ? t.errors[e as keyof typeof t.errors] : null;
  return (
    <main className="formpage" style={{ ["--th" as string]: TEMPLATES[template].hue }}>
      <span className="tag">{DICT[lang].models.names[template]}</span>
      <h1>{DICT[lang].models.names[template]}</h1>
      <p className="lead">{t.intro}</p>
      {err && <p className="err" role="alert">{err}</p>}
      <form action={submit}>
        <input type="hidden" name="template" value={template} />
        <input type="hidden" name="lang" value={lang} />
        <div aria-hidden="true" className="hp"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label>{t.name}<input name="name" required maxLength={60} /></label>
        <label>{t.tagline} <span className="hint">{t.taglineHint}</span><input name="tagline" maxLength={120} /></label>
        <label>{t.about}<textarea name="about" rows={4} maxLength={800} /></label>
        <label>{t.services} <span className="hint">{t.servicesHint}</span><textarea name="services" rows={4} /></label>
        <label>{t.phone}<input name="phone" required inputMode="tel" placeholder="0612345678" dir="ltr" /></label>
        <label>{t.address}<input name="address" maxLength={160} /></label>
        <div><button className="btn blue" type="submit">{t.send}</button></div>
      </form>
    </main>
  );
}

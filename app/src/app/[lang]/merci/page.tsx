import { notFound } from "next/navigation";
import { CONTACT_WHATSAPP } from "@/lib/sites";
import { DICT, isLang } from "@/i18n/dict";

export default async function Merci({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ id?: string }> }) {
  const { lang } = await params; const { id } = await searchParams;
  if (!isLang(lang)) notFound();
  const t = DICT[lang].merci;
  const text = encodeURIComponent(`${t.waMsg} (${(id ?? "").slice(0, 8)})`);
  return (
    <main className="hero page">
      <h1>{t.title} <span className="hl">{t.hl}</span>.</h1>
      <p className="lead">{t.text}</p>
      <div className="ctas"><a className="btn blue" href={`https://wa.me/${CONTACT_WHATSAPP}?text=${text}`}>{t.wa}</a></div>
    </main>
  );
}

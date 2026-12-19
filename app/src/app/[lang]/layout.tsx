import { notFound } from "next/navigation";
import type { Metadata } from "next";
import "./home.css";
import { DICT, LANGS, isLang } from "@/i18n/dict";
import { BRAND } from "@/lib/sites";
import { Header, Footer } from "@/components/Chrome";

export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = DICT[lang].hero;
  return { title: `${BRAND} · ${t.h1a} ${t.h1hl} ${t.h1b}`, description: t.lead,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `/${l}`])) },
    openGraph: { title: BRAND, description: t.lead, images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: BRAND, description: t.lead, images: ["/og.png"] } };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="hm" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="in"><Header lang={lang} />{children}<Footer lang={lang} /></div>
    </div>
  );
}

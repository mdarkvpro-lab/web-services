import Link from "next/link";
import { notFound } from "next/navigation";
import { DICT, isLang } from "@/i18n/dict";
import { Badges } from "@/components/Badges";

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICT[lang];
  return (
    <main>
      <section className="hero page">
        <span className="tag">{t.nav.about}</span>
        <h1>{t.about.title}</h1>
        <p className="lead">{t.about.lead}</p>
      </section>
      <section className="s story">
        <h2>{t.about.storyTitle}</h2>
        {t.about.story.map((p) => <p key={p}>{p}</p>)}
        <p><Link href={`/${lang}#khdma`} className="inline">{t.nav.work} →</Link></p>
      </section>
      <section className="s">
        <h2>{t.about.valuesTitle}</h2>
        <div className="steps">{t.about.values.map(([h, d]) => <div className="step" key={h}><b>{h}</b><p>{d}</p></div>)}</div>
      </section>
      <Badges lang={lang} />
      <section className="end"><Link className="btn blue" href={`/${lang}#models`}>{t.about.cta}</Link></section>
    </main>
  );
}

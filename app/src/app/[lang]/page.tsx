import Link from "next/link";
import { BRAND, TEMPLATES, CONTACT_WHATSAPP } from "@/lib/sites";
import { DICT, isLang } from "@/i18n/dict";
import { Badges } from "@/components/Badges";
import { notFound } from "next/navigation";

const MINI: Record<string, [string, string, string]> = {
  agency: ["hsl(222 45% 14%)", "hsl(222 90% 80%)", "Atlas Voyages"],
  restaurant: ["hsl(18 100% 94%)", "hsl(18 85% 40%)", "Dar Zitoun"],
  clinic: ["hsl(160 30% 92%)", "hsl(160 50% 24%)", "Cabinet Benali"],
  shop: ["hsl(280 30% 95%)", "hsl(280 45% 34%)", "Maison Lina"],
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICT[lang];
  return (
    <main>
      <section className="hero">
        <span className="tag">{t.hero.tag}</span>
        <h1>{t.hero.h1a} <span className="hl">{t.hero.h1hl}</span> {t.hero.h1b}</h1>
        <p className="lead">{t.hero.lead}</p>
        <div className="ctas"><Link className="btn blue" href="#models">{t.hero.cta}</Link>
          <a className="btn ghost" href={`https://wa.me/${CONTACT_WHATSAPP}`}>{t.hero.wa}</a></div>

        <div className="demo">
          <div className="chat">
            <span className="t">{t.demo.assistant}</span>
            <div className="msg ai">{t.demo.m1}</div>
            <div className="msg me">{t.demo.m2}</div>
            <div className="msg ai">{t.demo.m3}</div>
            <div className="msg me">{t.demo.m4}</div>
            <div className="typing" aria-hidden="true"><i /><i /><i /></div>
          </div>
          <div className="preview" dir="ltr">
            <div className="bar"><i /><i /><i /><span>atlas-voyages.{BRAND}</span></div>
            <div className="pv" dir={lang === "ar" ? "rtl" : "ltr"}>
              <small>{t.demo.pvTag}</small>
              <h3>{t.demo.pvTitle}</h3>
              <p>{t.demo.pvText}</p>
              <span className="b">{t.demo.pvCta}</span>
              <div className="row">{t.demo.pvItems.map((x) => <div key={x}>{x}</div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="s" id="models">
        <h2>{t.models.title}</h2>
        <p className="sub">{t.models.sub}</p>
        <div className="tpl">
          {Object.keys(TEMPLATES).map((id) => {
            const [bg, fg, name] = MINI[id];
            const label = t.models.names[id as keyof typeof t.models.names];
            return (
              <Link key={id} href={`/${lang}/start/${id}`}>
                <div className="mini" style={{ background: bg, color: fg }} dir="ltr"><span>{TEMPLATES[id as keyof typeof TEMPLATES].label}</span><b>{name}</b></div>
                <div className="meta">{label}<em>{t.models.go}</em></div>
              </Link>);
          })}
        </div>
      </section>

      <section className="s" id="khdma">
        <h2>{t.work.title}</h2>
        <p className="sub">{t.work.sub}</p>
        <div className="work">
          <a className="wk big" href="https://goodfly.netlify.app/fr">
            <div className="shots"><img src="/work/goodfly-pc.png" alt="GoodFly" width={1440} height={900} />
              <img className="tel" src="/work/goodfly-tel.png" alt="GoodFly mobile" width={780} height={1688} /></div>
            <div className="meta"><div><b>GoodFly</b><span>{t.work.goodflyType}</span></div><em>{t.work.see}</em></div>
            <ul>{t.work.goodflyTags.map((x) => <li key={x}>{x}</li>)}</ul>
          </a>
          <a className="wk" href="https://portfolio.51-170-139-128.sslip.io/">
            <div className="shots"><img src="/work/portfolio-pc.png" alt="mdarakvpro portfolio" width={1440} height={900} /></div>
            <div className="meta"><div><b>mdarakvpro</b><span>{t.work.pfType}</span></div><em>{t.work.see}</em></div>
            <ul>{t.work.pfTags.map((x) => <li key={x}>{x}</li>)}</ul>
          </a>
        </div>
      </section>

      <Badges lang={lang} />

      <section className="s" id="kifach">
        <h2>{t.steps.title}</h2>
        <p className="sub">{t.steps.sub}</p>
        <div className="steps">
          {t.steps.items.map(([h, d], i) => <div className="step" key={h}><span className="n">0{i + 1}</span><b>{h}</b><p>{d}</p></div>)}
        </div>
      </section>

      <section className="end">
        <h2>{t.end.title}</h2>
        <p className="sub">{t.end.sub}</p>
        <Link className="btn blue" href="#models">{t.end.cta}</Link>
      </section>
    </main>
  );
}

import { notFound } from "next/navigation";
import "@/site/site.css";

const SITE = {
  name: "Atlas Voyages", tagline: "Omra w Hajj b raha w thi9a, men Casablanca.",
  about: "Agence familiale men 2009. Kanwajjdo lik kolchi: wra9, tayyara, otel 9rib l-Haram, w mouraf9 m3ak f kol khatwa.",
  services: [["Omra", "Programmes 15 w 21 youm, kol chhar."], ["Hajj 2027", "Inscriptions m7loulin daba, blayss m7douda."], ["Voyages organisés", "Istanbul, Lmaldiv, Andalousia."]],
};
const V = { a: ["a", "A · Luxe"], b: ["bb", "B · Bold"], c: ["c", "C · Calme"] } as const;

export default async function Styles({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  if (!(v in V)) notFound();
  const [cls] = V[v as keyof typeof V];
  const s = SITE;
  return (
    <>
      <div className="pick">{Object.entries(V).map(([k, [, l]]) => <a key={k} href={`/styles/${k}`} className={k === v ? "on" : ""}>{l}</a>)}</div>
      <main className={`sv ${cls}`}>
        <div className="in">
          <nav><strong>{s.name}</strong><div className="links"><a href="#s">Services</a><a href="#c">Contact</a></div>
            <a className="b" href="#c">WhatsApp</a></nav>
        </div>
        <div className="in hero">
          <div>
            <span className="eyebrow">Agence de voyage · Casablanca</span>
            <h1>{v === "a" ? <>Safar <em>b thi9a</em>,<br />men 2009.</> : v === "b" ? <>Omra <em>b raha</em>.</> : <>Omra w Hajj, <em>b raha w thi9a</em>.</>}</h1>
            {v !== "c" && <p>{s.tagline}</p>}
            {v !== "c" && <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}><a className="b" href="#c">Hder m3ana f WhatsApp</a><a className="b g" href="#s">Chouf programmes</a></div>}
          </div>
          {v === "c" && <div className="panel"><p style={{ marginTop: 0 }}>{s.about}</p><a className="b" href="#c">Hder m3ana f WhatsApp</a></div>}
        </div>
        <section className="s" id="s"><div className="in">
          <h2>{v === "c" ? "Services" : "Chnou kan9addmo"}</h2>
          <div className="svc">{s.services.map(([t, d], i) => (
            <div className="card" key={t}>{v === "b" && <span className="n">0{i + 1}</span>}<b>{t}</b><span>{d}</span></div>))}</div>
          {v === "b" && <div className="band" id="c"><h2 style={{ margin: 0 }}>Blayss dyal Hajj 2027 m7douda.</h2><p>Sjjel daba bach t7jez blasstek 9bel ma tsala l-liste.</p><a className="b" href="#">Sjjel f WhatsApp</a></div>}
        </div></section>
        {v !== "b" && <section className="s" id="c"><div className="in"><h2>Contact</h2><p>+212 6 12 34 56 78 · Bd Zerktouni, Casablanca</p></div></section>}
      </main>
    </>
  );
}

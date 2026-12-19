import Link from "next/link";
import "./home.css";
import { BRAND, TEMPLATES, CONTACT_WHATSAPP } from "@/lib/sites";

const MINI: Record<string, [string, string, string]> = {
  agency: ["hsl(222 45% 14%)", "hsl(222 90% 80%)", "Atlas Voyages"],
  restaurant: ["hsl(18 100% 94%)", "hsl(18 85% 40%)", "Dar Zitoun"],
  clinic: ["hsl(160 30% 92%)", "hsl(160 50% 24%)", "Cabinet Benali"],
  shop: ["hsl(280 30% 95%)", "hsl(280 45% 34%)", "Maison Lina"],
};

export default function Home() {
  return (
    <main className="hm">
      <div className="in">
        <nav><span className="logo">{BRAND}</span>
          <div className="links"><a href="#models">Models</a><a href="#khdma">Khdmatna</a><a href="#kifach">Kifach</a><a href={`https://wa.me/${CONTACT_WHATSAPP}`}>Contact</a></div>
          <Link className="btn w" href="#models">Bda daba</Link></nav>

        <section className="hero">
          <span className="tag">Sites l-commerces f Lmaghrib</span>
          <h1>Goul lina chkoun nta. <span className="hl">Site dyalek</span> wajed.</h1>
          <p className="lead">Khtar model, jaweb 3la chi as2ila 3la l-business dyalek, w kanbniw lik site professionnel b smiya dyalek f 48 sa3a.</p>
          <div className="ctas"><Link className="btn blue" href="#models">Khtar model</Link>
            <a className="btn ghost" href={`https://wa.me/${CONTACT_WHATSAPP}`}>Hder m3ana f WhatsApp</a></div>

          <div className="demo" aria-label="Mital: conversation w site li tla3">
            <div className="chat">
              <span className="t">Assistant</span>
              <div className="msg ai">Salam! Chnou smiya dyal l-agence dyalek, w chnou kat9addmo ktar?</div>
              <div className="msg me">Atlas Voyages, Casa. Omra w Hajj ktar.</div>
              <div className="msg ai">Mzyan. Bghiti style serieux w classique, wla moderne?</div>
              <div className="msg me">Classique, b lwan dafyin.</div>
              <div className="typing" aria-hidden="true"><i /><i /><i /></div>
            </div>
            <div className="preview">
              <div className="bar"><i /><i /><i /><span>atlas-voyages.{BRAND}</span></div>
              <div className="pv">
                <small>AGENCE DE VOYAGE · CASABLANCA</small>
                <h3>Omra w Hajj, b thi9a men 2009.</h3>
                <p>Wra9, tayyara, otel 9rib l-Haram. Kolchi 3lina.</p>
                <span className="b">Hder m3ana f WhatsApp</span>
                <div className="row"><div>Omra</div><div>Hajj 2027</div><div>Voyages</div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="s" id="models">
          <h2>Khtar model dyalek.</h2>
          <p className="sub">Kol model kaytbeddel 3la 7sab l-business dyalek: lwan, ktaba, services.</p>
          <div className="tpl">
            {Object.entries(TEMPLATES).map(([id, t]) => {
              const [bg, fg, name] = MINI[id];
              return (
                <Link key={id} href={`/start/${id}`}>
                  <div className="mini" style={{ background: bg, color: fg }}><span>{t.label}</span><b>{name}</b></div>
                  <div className="meta">{t.darija}<em>Bda →</em></div>
                </Link>);
            })}
          </div>
        </section>

        <section className="s" id="khdma">
          <h2>Sites li khdemna 3lihom.</h2>
          <p className="sub">Projets 7a9i9iyin, live daba.</p>
          <div className="work">
            <a className="wk big" href="https://goodfly.netlify.app/fr">
              <div className="shots"><img src="/work/goodfly-pc.png" alt="GoodFly, page d'accueil sur ordinateur" width={1440} height={900} />
                <img className="tel" src="/work/goodfly-tel.png" alt="GoodFly sur telephone" width={780} height={1688} /></div>
              <div className="meta"><div><b>GoodFly</b><span>Agence de voyage · Rabat-Salé</span></div><em>Chouf site →</em></div>
              <ul><li>Français w العربية</li><li>Demandes de réservation</li><li>Espace dyal l-agence</li><li>Bouton WhatsApp</li></ul>
            </a>
            <a className="wk" href="https://portfolio.51-170-139-128.sslip.io/">
              <div className="shots"><img src="/work/portfolio-pc.png" alt="Portfolio mdarakvpro" width={1440} height={900} /></div>
              <div className="meta"><div><b>mdarakvpro</b><span>Portfolio · développeur</span></div><em>Chouf site →</em></div>
              <ul><li>Animation live</li><li>Projets w certifications</li><li>Testé f iPhone w Android</li></ul>
            </a>
          </div>
        </section>

        <section className="s" id="kifach">
          <h2>3 khatwat, w safi.</h2>
          <p className="sub">Ma khassek t3ref walo f l-informatique.</p>
          <div className="steps">
            <div className="step"><span className="n">01</span><b>Khtar model</b><p>Agence, restaurant, cabinet wla magasin.</p></div>
            <div className="step"><span className="n">02</span><b>Goul lina 3lik</b><p>Smiya, services, lwan, w kifach bghiti tban.</p></div>
            <div className="step"><span className="n">03</span><b>Site dyalek live</b><p>F 48 sa3a, m3a bouton WhatsApp l clients dyalek.</p></div>
          </div>
        </section>

        <section className="end">
          <h2>Clients dyalek kaygoglo 3lik daba.</h2>
          <p className="sub">Kol nhar bla site, kaymchiw l chi wa7ed akhor.</p>
          <Link className="btn blue" href="#models">Bda site dyalek</Link>
        </section>
      </div>
    </main>
  );
}

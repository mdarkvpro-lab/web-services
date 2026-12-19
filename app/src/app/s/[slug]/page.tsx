import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/site/site.css";
import { getStore } from "@/server/store";
import { TEMPLATES, BRAND, type TemplateId } from "@/lib/sites";

// Each template gets one of the three looks the owner picked from.
const LOOK: Record<TemplateId, "a" | "bb" | "c"> = { agency: "a", restaurant: "bb", clinic: "c", shop: "bb" };

async function load(slug: string) { return (await getStore()).siteBySlug(slug); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = await load((await params).slug);
  if (!s) return { title: BRAND };
  return { title: s.name, description: s.tagline || s.about.slice(0, 150), openGraph: { title: s.name, description: s.tagline } };
}

export default async function Site({ params }: { params: Promise<{ slug: string }> }) {
  const s = await load((await params).slug);
  if (!s) notFound();
  const look = LOOK[s.template];
  const wa = `https://wa.me/${s.phone.replace("+", "")}`;
  const tel = s.phone.replace(/^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "+212 $1 $2 $3 $4 $5");
  const words = s.name.split(" ");
  const title = words.length > 1 ? <>{words.slice(0, -1).join(" ")} <em>{words.at(-1)}</em></> : <em>{s.name}</em>;
  return (
    <main className={`sv ${look}`} dir="auto">
      <div className="in"><nav><strong>{s.name}</strong>
        <div className="links">{s.services.length > 0 && <a href="#s">Services</a>}<a href="#c">Contact</a></div>
        <a className="b" href={wa}>WhatsApp</a></nav></div>
      <div className="in hero">
        <div>
          <span className="eyebrow">{TEMPLATES[s.template].label}{s.address ? ` · ${s.address.split(",").at(-1)?.trim()}` : ""}</span>
          <h1>{title}</h1>
          {s.tagline && <p>{s.tagline}</p>}
          {look !== "c" && <div className="ctaRow"><a className="b" href={wa}>Écrire sur WhatsApp</a><a className="b g" href={`tel:${s.phone}`}>Appeler</a></div>}
        </div>
        {look === "c" && <div className="panel">{s.about && <p style={{ marginTop: 0 }}>{s.about}</p>}<a className="b" href={wa}>Écrire sur WhatsApp</a></div>}
      </div>
      {s.about && look !== "c" && <section className="s"><div className="in"><h2>À propos</h2><p>{s.about}</p></div></section>}
      {s.services.length > 0 && <section className="s" id="s"><div className="in">
        <h2>Services</h2>
        <div className="svc">{s.services.map((x, i) => <div className="card" key={x}>{look === "bb" && <span className="n">0{i + 1}</span>}<b>{x}</b></div>)}</div>
      </div></section>}
      <section className="s" id="c"><div className="in">
        <h2>Contact</h2>
        <p><a className="plain" href={`tel:${s.phone}`}>{tel}</a>{s.address && <> · {s.address}</>}</p>
        <div className="ctaRow"><a className="b" href={wa}>WhatsApp</a></div>
        <p className="made">Site créé avec <a className="plain" href="/fr">{BRAND}</a></p>
      </div></section>
    </main>
  );
}

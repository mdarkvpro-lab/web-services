import { notFound } from "next/navigation";
import { siteBySlug, TEMPLATES } from "@/lib/sites";


export default async function Site({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await siteBySlug(slug);
  if (!s) notFound();
  const t = TEMPLATES[s.template];
  const wa = s.phone.replace("+", "");
  return (
    <main style={{ ["--h" as string]: t.hue }}>
      <section className="hero"><div className="wrap">
        <p className="muted">{t.label}</p>
        <h1>{s.name}</h1>
        {s.tagline && <p className="muted">{s.tagline}</p>}
        <div className="row"><a className="btn" href={`https://wa.me/${wa}`}>Contact WhatsApp</a>
          <a className="btn ghost" href={`tel:${s.phone}`}>Appeler</a></div>
      </div></section>
      <div className="wrap">
        {s.about && <><h2>Chkoun 7na</h2><p>{s.about}</p></>}
        {s.services.length > 0 && <><h2>Services</h2><div className="grid">
          {s.services.map((x) => <div key={x} className="card">{x}</div>)}</div></>}
        {s.address && <><h2>Adresse</h2><p>{s.address}</p></>}
      </div>
    </main>
  );
}

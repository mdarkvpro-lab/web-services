import Link from "next/link";
import { TEMPLATES, BRAND } from "@/lib/sites";

export default function Home() {
  return (
    <main>
      <section className="hero"><div className="wrap">
        <p className="muted">{BRAND}</p>
        <h1>Site dyalek wajed f <span className="hl">48 sa3a</span>.</h1>
        <p className="muted">Khtar model, goul lina 3la l-business dyalek, w 7na nbniw lik l-ba9i.</p>
      </div></section>
      <div className="wrap">
        <h2>Khtar model</h2>
        <div className="grid">
          {Object.entries(TEMPLATES).map(([id, t]) => (
            <Link key={id} href={`/start/${id}`} className="card" style={{ ["--h" as string]: t.hue }}>
              <strong>{t.darija}</strong>
              <p className="muted">{t.example}</p>
              <span className="hl">Bda →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

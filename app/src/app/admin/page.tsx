import Link from "next/link";
import { requireAdmin } from "@/server/guard";
import { getStore } from "@/server/store";
import { computeStats } from "@/lib/stats";
import { TEMPLATES } from "@/lib/sites";
import { logout } from "./actions";

const fmtDay = (d: string, o: Intl.DateTimeFormatOptions) => new Date(`${d}T00:00:00Z`).toLocaleDateString("fr-FR", { timeZone: "UTC", ...o });
const ago = (iso: string) => {
  const h = Math.floor((Date.now() - Date.parse(iso)) / 3_600_000);
  return h < 1 ? "il y a moins d'une heure" : h < 24 ? `il y a ${h} h` : `il y a ${Math.floor(h / 24)} j`;
};

export default async function Dashboard() {
  await requireAdmin();
  const store = await getStore();
  const [rs, errors] = await Promise.all([store.listRequests(), store.recentErrors(50)]);
  const s = computeStats(rs);
  const errors24h = errors.filter((e) => Date.now() - Date.parse(e.at) < 86_400_000).length;
  const max = Math.max(1, ...s.daily.map((d) => d.n));
  const tplMax = Math.max(1, ...s.byTemplate.map((t) => t.n));
  const delta = s.thisWeek - s.lastWeek;
  return (
    <main className="admin dash">
      <div className="head"><h1>Tableau de bord</h1><form action={logout}><button className="btn ghost">Déconnexion</button></form></div>
      <div className="tabs"><Link className="on" href="/admin">Tableau de bord</Link><Link href="/admin/demandes">Demandes</Link></div>

      <div className="tiles">
        <div className="tile hl"><span>À traiter</span><b>{s.byStatus.new}</b><em>{s.waiting[0] ? `la plus ancienne ${ago(s.waiting[0].createdAt)}` : "rien en attente"}</em></div>
        <div className="tile"><span>Cette semaine</span><b>{s.thisWeek}</b><em>{delta === 0 ? "comme la semaine dernière" : `${delta > 0 ? "+" : "−"}${Math.abs(delta)} vs semaine dernière`}</em></div>
        <div className="tile"><span>Sites en ligne</span><b>{s.byStatus.published}</b><em>{Math.round(s.publishedRate * 100)} % des demandes</em></div>
        <div className="tile"><span>Erreurs (24 h)</span><b>{errors24h}</b><em>{errors24h ? "voir la liste des demandes" : "tout va bien"}</em></div>
      </div>

      <section className="panel2">
        <h2 className="small">Demandes par jour, 14 derniers jours</h2>
        <div className="bars" role="img" aria-label={`Demandes par jour: ${s.daily.map((d) => `${fmtDay(d.day, { day: "numeric", month: "short" })} ${d.n}`).join(", ")}`}>
          {s.daily.map((d) => (
            <div className="col" key={d.day} tabIndex={0}>
              <span className="tip">{fmtDay(d.day, { weekday: "short", day: "numeric", month: "short" })} · {d.n} demande{d.n > 1 ? "s" : ""}</span>
              <div className="bf" style={{ height: `${(d.n / max) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="axis"><span>{fmtDay(s.daily[0].day, { day: "numeric", month: "short" })}</span><span>max {max}</span><span>aujourd&apos;hui</span></div>
      </section>

      <div className="two">
        <section className="panel2">
          <h2 className="small">Modèles choisis</h2>
          <ul className="hbars">{s.byTemplate.map((t) => (
            <li key={t.id}><span className="lbl">{TEMPLATES[t.id].label}</span><span className="track"><i style={{ width: `${(t.n / tplMax) * 100}%` }} /></span><b>{t.n}</b></li>))}
          </ul>
        </section>
        <section className="panel2">
          <h2 className="small">En attente</h2>
          {s.waiting.length === 0 ? <p className="sub">Aucune demande en attente.</p> :
            <ul className="wait">{s.waiting.slice(0, 6).map((r) => (
              <li key={r.id}><Link href={`/admin/${r.id}`}>{r.name}</Link><span>{TEMPLATES[r.template].label} · {ago(r.createdAt)}</span></li>))}
            </ul>}
          {s.waiting.length > 6 && <Link className="inline" href="/admin/demandes?f=new">Voir les {s.waiting.length} →</Link>}
        </section>
      </div>
    </main>
  );
}

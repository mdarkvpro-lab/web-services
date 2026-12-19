import Link from "next/link";
import { requireAdmin } from "@/server/guard";
import { getStore } from "@/server/store";
import { TEMPLATES, BRAND } from "@/lib/sites";
import { publish, setHidden, logout } from "../actions";

const STATUS = { new: "Nouveau", published: "En ligne", hidden: "Masqué" } as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  await requireAdmin();
  const { f } = await searchParams;
  const store = await getStore();
  const [all, errors] = await Promise.all([store.listRequests(), store.recentErrors(5)]);
  const rs = f && f in STATUS ? all.filter((r) => r.status === f) : all;
  const count = (s: keyof typeof STATUS) => all.filter((r) => r.status === s).length;
  return (
    <main className="admin">
      <div className="head">
        <h1>Demandes</h1>
        <form action={logout}><button className="btn ghost">Déconnexion</button></form>
      </div>
      <div className="tabs"><Link href="/admin">Tableau de bord</Link><Link className="on" href="/admin/demandes">Demandes</Link></div>
      <div className="filters">
        <Link className={!f ? "on" : ""} href="/admin/demandes">Toutes <b>{all.length}</b></Link>
        {(Object.keys(STATUS) as (keyof typeof STATUS)[]).map((s) => <Link key={s} className={f === s ? "on" : ""} href={`/admin/demandes?f=${s}`}>{STATUS[s]} <b>{count(s)}</b></Link>)}
      </div>
      {rs.length === 0 && <p className="sub">Aucune demande ici.</p>}
      <div className="list">
        {rs.map((r) => (
          <article key={r.id} className="req">
            <div className="who">
              <Link href={`/admin/${r.id}`}><b>{r.name}</b></Link>
              <span>{TEMPLATES[r.template].label} · <span className="mono">{r.phone}</span> · {new Date(r.createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</span>
              {r.slug && <a className="mono link" href={`/s/${r.slug}`}>{r.slug}.{BRAND}</a>}
            </div>
            <span className={`st ${r.status}`}>{STATUS[r.status]}</span>
            <div className="acts">
              <Link className="btn ghost" href={`/admin/${r.id}`}>Modifier</Link>
              <a className="btn ghost" href={`https://wa.me/${r.phone.replace("+", "")}`}>WhatsApp</a>
              {r.status !== "published"
                ? <form action={r.status === "hidden" ? setHidden : publish}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="hidden" value="0" /><button className="btn blue">Publier</button></form>
                : <form action={setHidden}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="hidden" value="1" /><button className="btn ghost">Masquer</button></form>}
            </div>
          </article>
        ))}
      </div>
      <h2 className="small">Dernières erreurs</h2>
      {errors.length === 0 ? <p className="sub">Aucune erreur.</p> :
        <ul className="errs">{errors.map((e, i) => <li key={i}><span className="mono">{new Date(e.at).toLocaleString("fr-FR")}</span> <b>{e.where}</b> {e.message.split("\n")[0]}</li>)}</ul>}
    </main>
  );
}

import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { listRequests, publish, TEMPLATES, BRAND } from "@/lib/sites";


async function doPublish(f: FormData) { "use server"; await publish(String(f.get("id"))); revalidatePath("/admin"); }

export default async function Admin() {
  await connection();
  const rs = await listRequests();
  return (
    <main className="wrap">
      <h1>Demandes</h1>
      <p className="muted">Test version: bla mot de passe, ma t7tch had l-page live.</p>
      <table><thead><tr><th>Business</th><th>Model</th><th>Telephone</th><th></th></tr></thead><tbody>
        {rs.map((r) => (
          <tr key={r.id}>
            <td><strong>{r.name}</strong><br /><span className="muted id">{r.id.slice(0, 8)}</span></td>
            <td>{TEMPLATES[r.template].darija}</td>
            <td className="id">{r.phone}</td>
            <td>{r.slug
              ? <a href={`/s/${r.slug}`}>{r.slug}.{BRAND}</a>
              : <form action={doPublish}><input type="hidden" name="id" value={r.id} /><button className="btn">Publier</button></form>}
            </td>
          </tr>))}
      </tbody></table>
    </main>
  );
}

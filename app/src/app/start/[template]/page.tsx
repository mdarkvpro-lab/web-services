import { notFound, redirect } from "next/navigation";
import { TEMPLATES, isTemplate, parseRequest, addRequest } from "@/lib/sites";

async function submit(formData: FormData) {
  "use server";
  const r = parseRequest(formData);
  if (!r.ok) redirect(`/start/${formData.get("template")}?e=${encodeURIComponent(r.error)}`);
  const req = await addRequest(r.req);
  redirect(`/merci?id=${req.id}`);
}

export default async function Start({ params, searchParams }: { params: Promise<{ template: string }>; searchParams: Promise<{ e?: string }> }) {
  const { template } = await params; const { e } = await searchParams;
  if (!isTemplate(template)) notFound();
  const t = TEMPLATES[template];
  return (
    <main className="wrap" style={{ ["--h" as string]: t.hue }}>
      <h1>{t.darija}</h1>
      <p className="muted">3ammer had l-ma3loumat. Ghadi nbniw site w nsiftou lik f WhatsApp.</p>
      {e && <p className="err">{e}</p>}
      <form action={submit}>
        <input type="hidden" name="template" value={template} />
        <label>Smiya dyal l-business<input name="name" required maxLength={60} /></label>
        <label>Jomla 9sira <span className="hint">ex: "Omra b raha w thi9a"</span><input name="tagline" maxLength={120} /></label>
        <label>3la l-business dyalek<textarea name="about" rows={4} maxLength={800} /></label>
        <label>Services <span className="hint">wa7ed f kol ster</span><textarea name="services" rows={4} /></label>
        <label>Telephone / WhatsApp<input name="phone" required inputMode="tel" placeholder="0612345678" /></label>
        <label>Adresse<input name="address" maxLength={160} /></label>
        <div><button className="btn" type="submit">Sift</button></div>
      </form>
    </main>
  );
}

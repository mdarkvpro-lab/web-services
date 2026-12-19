import { CONTACT_WHATSAPP } from "@/lib/sites";

export default async function Merci({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const text = encodeURIComponent(`Salam, sifte demande dyal site (${id ?? ""})`);
  return (
    <main className="wrap">
      <h1>Wslatna <span className="hl">demande dyalek</span>.</h1>
      <p className="muted">Ghadi nsiftou lik site f WhatsApp. Ila bghiti tzid chi 7aja daba, kteb lina.</p>
      <a className="btn" href={`https://wa.me/${CONTACT_WHATSAPP}?text=${text}`}>Hder m3ana f WhatsApp</a>
    </main>
  );
}

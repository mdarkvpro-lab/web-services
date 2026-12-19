import { getStore } from "@/server/store";
import { logError } from "@/server/guard";

export async function GET() {
  const started = Date.now();
  try {
    const store = await getStore();
    await store.ping();
    return Response.json({ ok: true, store: store.kind, ms: Date.now() - started, version: process.env.COMMIT_REF?.slice(0, 7) ?? "dev" },
      { headers: { "cache-control": "no-store" } });
  } catch (e) {
    await logError("health", e);
    return Response.json({ ok: false }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}

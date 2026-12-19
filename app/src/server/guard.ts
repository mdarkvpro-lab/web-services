import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, checkToken, hashIp } from "./auth";
import { getStore } from "./store";

export async function requireAdmin() {
  if (!checkToken((await cookies()).get(COOKIE)?.value)) redirect("/admin/login");
}

export async function clientIpHash(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-nf-client-connection-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";
  return hashIp(ip);
}

export const LIMIT = { requests: 5, windowMs: 10 * 60 * 1000 };

export async function logError(where: string, e: unknown) {
  const message = e instanceof Error ? `${e.message}\n${e.stack ?? ""}` : String(e);
  console.error(`[${where}]`, message);
  try { await (await getStore()).logError(where, message); } catch (x) { console.error("[logError] failed", x); }
}

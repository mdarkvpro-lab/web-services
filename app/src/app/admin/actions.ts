"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { COOKIE, checkPassword, makeToken } from "@/server/auth";
import { requireAdmin, logError } from "@/server/guard";
import { getStore } from "@/server/store";
import { parsePatch } from "@/lib/sites";

const tries = new Map<string, { n: number; at: number }>();

export async function login(f: FormData) {
  const key = "admin";                       // one admin; slow everyone down after 5 bad tries
  const t = tries.get(key);
  if (t && t.n >= 5 && Date.now() - t.at < 15 * 60_000) redirect("/admin/login?e=wait");
  if (!checkPassword(String(f.get("password") ?? ""))) {
    tries.set(key, { n: (t && Date.now() - t.at < 15 * 60_000 ? t.n : 0) + 1, at: Date.now() });
    await new Promise((r) => setTimeout(r, 600));
    redirect("/admin/login?e=bad");
  }
  tries.delete(key);
  (await cookies()).set(COOKIE, makeToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production" && !process.env.WS_INSECURE_COOKIE, sameSite: "strict", path: "/admin", maxAge: 7 * 24 * 3600 });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
  redirect("/admin/login");
}

export async function publish(f: FormData) {
  await requireAdmin();
  try { await (await getStore()).publish(String(f.get("id"))); } catch (e) { await logError("publish", e); }
  revalidatePath("/admin", "layout");
}

export async function setHidden(f: FormData) {
  await requireAdmin();
  try { await (await getStore()).setHidden(String(f.get("id")), f.get("hidden") === "1"); } catch (e) { await logError("hide", e); }
  revalidatePath("/admin", "layout");
}

export async function save(f: FormData) {
  await requireAdmin();
  const id = String(f.get("id"));
  const r = parsePatch(f);
  if (!r.ok) redirect(`/admin/${id}?e=${r.error}`);
  try { await (await getStore()).updateRequest(id, (r as Extract<typeof r, { ok: true }>).patch); }
  catch (e) { if (e && typeof e === "object" && "digest" in e) throw e; await logError("save", e); redirect(`/admin/${id}?e=server`); }
  redirect(`/admin/${id}?ok=1`);
}

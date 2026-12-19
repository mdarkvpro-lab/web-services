import "server-only";
import type { NewRequest, Request, RequestPatch } from "@/lib/sites";

export interface Store {
  kind: "file" | "supabase";
  ping(): Promise<void>;
  addRequest(r: NewRequest, ip: string): Promise<Request>;
  listRequests(): Promise<Request[]>;
  getRequest(id: string): Promise<Request | null>;
  updateRequest(id: string, patch: RequestPatch): Promise<Request | null>;
  publish(id: string): Promise<string>;
  setHidden(id: string, hidden: boolean): Promise<void>;
  siteBySlug(slug: string): Promise<Request | null>;
  countRecentByIp(ip: string, sinceMs: number): Promise<number>;
  logError(where: string, message: string): Promise<void>;
  recentErrors(limit: number): Promise<{ at: string; where: string; message: string }[]>;
}

let cached: Store | null = null;
export async function getStore(): Promise<Store> {
  if (cached) return cached;
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { supabaseStore } = await import("./supabaseStore");
    cached = supabaseStore(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  } else {
    if (process.env.NODE_ENV === "production" && process.env.NETLIFY) throw new Error("Supabase env vars missing in production");
    const { fileStore } = await import("./fileStore");
    cached = fileStore(process.env.WS_DATA_DIR ?? "data");
  }
  return cached;
}

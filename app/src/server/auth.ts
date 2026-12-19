// Admin sign-in: one password from env, a signed cookie that expires. No user table.
import { createHmac, timingSafeEqual, createHash } from "node:crypto";

export const COOKIE = "ws_admin";
const DAY = 24 * 3600 * 1000;

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return s;
}
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function makeToken(now = Date.now(), ttl = 7 * DAY): string {
  const exp = String(now + ttl);
  return `${exp}.${sign(exp)}`;
}

export function checkToken(token: string | undefined, now = Date.now()): boolean {
  if (!token) return false;
  const [exp, mac] = token.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < now) return false;
  const a = Buffer.from(mac), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}

export function checkPassword(given: string): boolean {
  const want = process.env.ADMIN_PASSWORD;
  if (!want || want.length < 10) return false;   // no password set: nobody gets in
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(given), h(want));
}

// We keep a hash, not the address, so the table holds no raw IPs.
export function hashIp(ip: string): string {
  return createHmac("sha256", secret()).update(`ip:${ip}`).digest("base64url").slice(0, 22);
}

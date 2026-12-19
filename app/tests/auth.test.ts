import { describe, it, expect } from "vitest";
import { makeToken, checkToken, checkPassword, hashIp } from "@/server/auth";

describe("admin auth", () => {
  it("accepts a fresh token", () => expect(checkToken(makeToken())).toBe(true));
  it("rejects an expired token", () => expect(checkToken(makeToken(0, 1000), 5000)).toBe(false));
  it("rejects a tampered token", () => { const [e, m] = makeToken().split("."); expect(checkToken(`${Number(e) + 1}.${m}`)).toBe(false); });
  it("rejects junk", () => { for (const t of [undefined, "", "x", "1.", ".abc", "abc.def"]) expect(checkToken(t)).toBe(false); });
  it("password", () => { expect(checkPassword("correct horse battery")).toBe(true); expect(checkPassword("wrong")).toBe(false); });
  it("hashes IPs, stable and not raw", () => { expect(hashIp("1.2.3.4")).toBe(hashIp("1.2.3.4")); expect(hashIp("1.2.3.4")).not.toContain("1.2.3.4"); });
});

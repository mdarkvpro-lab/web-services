import { describe, it, expect } from "vitest";
import { normalisePhone, slugify, uniqueSlug, parseRequest } from "@/lib/sites";

const form = (o: Record<string, string>) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };

describe("phone", () => {
  it.each([["0612345678", "+212612345678"], ["06 12 34 56 78", "+212612345678"], ["+212 7 12 34 56 78", "+212712345678"], ["00212512345678", "+212512345678"]])("%s", (a, b) => expect(normalisePhone(a)).toBe(b));
  it.each(["123", "0812345678", "06123456", "+33612345678", ""])("rejects %s", (a) => expect(normalisePhone(a)).toBeNull());
});

describe("slug", () => {
  it("strips accents and spaces", () => expect(slugify("Agence Hôtel  du Sud!")).toBe("agence-hotel-du-sud"));
  it("Arabic-only name still gets a slug", () => expect(slugify("متجر لينا")).toBe("site"));
  it("adds a number when taken", () => expect(uniqueSlug("a", new Set(["a", "a-2"]))).toBe("a-3"));
});

describe("parseRequest", () => {
  it("cleans markup and splits services", () => {
    const r = parseRequest(form({ template: "shop", name: "<b>Lina</b>", phone: "0612345678", services: "A\n\n B \n<script>" }));
    expect(r.ok && r.req.name).toBe("bLina/b");
    expect(r.ok && r.req.services).toEqual(["A", "B", "script"]);
  });
  it.each([["template", { template: "bank", name: "x", phone: "0612345678" }], ["name", { template: "shop", name: "  ", phone: "0612345678" }], ["phone", { template: "shop", name: "x", phone: "1" }]])("error %s", (code, o) => {
    const r = parseRequest(form(o as Record<string, string>));
    expect(r.ok).toBe(false); expect(!r.ok && r.error).toBe(code);
  });
  it("caps services at 8", () => {
    const r = parseRequest(form({ template: "shop", name: "x", phone: "0612345678", services: Array.from({ length: 12 }, (_, i) => `s${i}`).join("\n") }));
    expect(r.ok && r.req.services.length).toBe(8);
  });
});

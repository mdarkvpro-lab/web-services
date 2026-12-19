import { describe, it, expect, beforeEach } from "vitest";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileStore } from "@/server/fileStore";

const base = { template: "agency" as const, name: "Agence Hôtel", tagline: "", about: "", services: [], phone: "+212612345678", address: "" };
let s: ReturnType<typeof fileStore>;
beforeEach(() => { s = fileStore(mkdtempSync(path.join(tmpdir(), "ws-"))); });

describe("file store", () => {
  it("publishes with unique slugs", async () => {
    const a = await s.addRequest(base, "ip1"); const b = await s.addRequest(base, "ip1");
    expect(await s.publish(a.id)).toBe("agence-hotel");
    expect(await s.publish(b.id)).toBe("agence-hotel-2");
    expect(await s.publish(a.id)).toBe("agence-hotel");
  });
  it("hidden sites are not served", async () => {
    const a = await s.addRequest(base, "ip"); const slug = await s.publish(a.id);
    await s.setHidden(a.id, true); expect(await s.siteBySlug(slug)).toBeNull();
    await s.setHidden(a.id, false); expect((await s.siteBySlug(slug))?.id).toBe(a.id);
  });
  it("unpublished requests are not served", async () => { await s.addRequest(base, "ip"); expect(await s.siteBySlug("agence-hotel")).toBeNull(); });
  it("counts recent requests per ip", async () => {
    await s.addRequest(base, "x"); await s.addRequest(base, "x"); await s.addRequest(base, "y");
    expect(await s.countRecentByIp("x", 60_000)).toBe(2);
  });
  it("parallel writes do not lose data", async () => {
    await Promise.all(Array.from({ length: 20 }, (_, i) => s.addRequest({ ...base, name: `n${i}` }, "ip")));
    expect((await s.listRequests()).length).toBe(20);
  });
  it("updates and logs errors", async () => {
    const a = await s.addRequest(base, "ip"); await s.updateRequest(a.id, { tagline: "new" });
    expect((await s.getRequest(a.id))?.tagline).toBe("new");
    await s.logError("t", "boom"); expect((await s.recentErrors(5))[0].message).toBe("boom");
  });
});

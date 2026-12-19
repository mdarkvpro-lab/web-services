# web.services Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A site where a small-business owner picks a model, chats with Claude, previews, approves, and gets a live site at `<slug>.web.services`.

**Architecture:** Next.js app. Claude (Messages API, own loop) only edits a zod-checked `SiteData` object through tools; a renderer turns `SiteData` + template into the page. Supabase stores sites, conversations, cost and error logs; a `Store` interface has an in-memory version for tests. A mock Claude client runs everything without a key.

**Tech Stack:** Next.js 15 (App Router), TypeScript, zod 4, `@anthropic-ai/sdk`, Supabase JS, vitest, Netlify.

**Spec:** `docs/superpowers/specs/2026-12-19-web-services-design.md`

## Global Constraints
- Model `claude-opus-5-5`, `thinking: {type:"adaptive"}`, `output_config.effort: "medium"`, `betas:["server-side-fallback-2026-07-01"]`, `fallbacks:"default"`.
- Max 6 agent rounds per owner message; max $0.50 per conversation (stop and tell the owner to WhatsApp me).
- `WS_MOCK=1` or no `ANTHROPIC_API_KEY` → mock client. Mock runs log to a separate table flag `mock=true`.
- Claude never writes HTML: only `SiteData` fields. Links only on allowlist: `wa.me`, `instagram.com`, `facebook.com`, `maps.google.com`, `google.com/maps`.
- Owner languages: Darija, French, English. UI copy in French + Darija.
- UI follows the 17 rules in `~/.claude/CLAUDE.md` (svh, no sideways scroll at 320 px, focus rings, nowrap buttons, OG tags + 1200×630 image).
- Rate limits: 20 chat messages / 10 min per IP; 200 messages per conversation.
- Name "web.services" is a placeholder: keep it in one constant `BRAND` in `src/brand.ts`.

## Review Focus
1. Owner writes in Darija with Latin letters ("bghit site l agence dyali") → Claude still asks the next question, never errors. Test: mock eval case + `agent.test.ts` "darija input".
2. Owner gives a phone like `0612345678` → stored normalised `+212612345678` (reuse ma-phone logic). Test in `schema.test.ts`.
3. Slug already taken or with spaces/accents ("Agence Hôtel") → `agence-hotel`, and `-2` if taken. Test in `store.test.ts`.
4. Owner closes the tab mid-chat and comes back → conversation resumes from Supabase by id in localStorage. Test in `api-chat.test.ts`.
5. Claude returns an invalid field or a non-allowlisted link → tool result is an error, site unchanged, loop continues. Test in `agent.test.ts`.

---

### Task 1: Scaffold, health check, CI

**Files:** Create `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `CLAUDE.md`, `src/brand.ts`, `src/app/api/health/route.ts`, `.github/workflows/ci.yml`, `tests/health.test.ts`.
**Interfaces:** Produces `GET /api/health` → `{ok:true, version:string, mock:boolean}`; `BRAND` constant.

- [ ] Write `health.test.ts`: calls the route handler, expects status 200 and `ok === true`.
- [ ] Run `npx vitest run tests/health.test.ts` → FAIL (module missing).
- [ ] Scaffold Next.js (`create-next-app --ts --app --no-tailwind`), add the route, CLAUDE.md (stack, commands, "tests first", design rules pointer).
- [ ] Run tests → PASS. `npx tsc --noEmit` clean.
- [ ] CI: `npm ci`, typecheck, `vitest run` on every PR and push. Commit.

### Task 2: SiteData schema, templates, renderer, guard

**Files:** Create `src/site/schema.ts`, `src/site/templates.ts`, `src/site/guard.ts`, `src/site/render.tsx`; tests `tests/schema.test.ts`, `tests/render.test.tsx`.
**Interfaces:**
- `SiteData` (zod): `{template: "agency"|"clinic"|"shop"|"restaurant", name, tagline, about, services: {title, text}[] (≤8), tone: "serious"|"warm"|"modern", colorHue: 0-359, phone, whatsapp?, email?, address?, links: url[] (≤5)}`. All strings trimmed, ≤ limits.
- `SitePatch = Partial<SiteData>`; `applyPatch(site, patch): {ok:true, site} | {ok:false, errors:string[]}`.
- `guardText(s): string[]` (errors: markup `<`/`javascript:`, non-allowlisted links).
- `TEMPLATES[id]: {label, requiredFields: (keyof SiteData)[], sections}`; `missingFields(site): string[]`.
- `<SitePage data={SiteData}/>`; palette from one hue (rule 4).

- [ ] Tests: valid patch applies; `phone "0612345678"` → `"+212612345678"`; `about: "<script>"` rejected; link `evil.com` rejected, `wa.me/2126…` accepted; `missingFields` of empty agency lists name, phone, services.
- [ ] Render test: `SitePage` output contains name and each service title, no raw `<script`.
- [ ] Run → FAIL; implement; run → PASS; commit.

### Task 3: Store (Supabase + in-memory)

**Files:** Create `src/store/types.ts`, `src/store/memory.ts`, `src/store/supabase.ts`, `supabase/migrations/0001_init.sql`; test `tests/store.test.ts`.
**Interfaces:** `Store` with
`createConversation(template): Conversation`, `getConversation(id)`, `appendMessage(id, role, content)`, `saveSite(id, SiteData)`, `publish(id, wantedSlug): string /*slug*/`, `getSiteBySlug(slug)`, `logCost(row)`, `logError(row)`, `costSoFar(id): number`.
Tables: `conversations, messages, sites, cost_log(input, output, cache_write, cache_read, usd, mock), error_log`. RLS: no public access; server uses service key.

- [ ] Tests run against `memory.ts` (same suite exported for supabase when `SUPABASE_TEST_URL` set): slugify `"Agence Hôtel"` → `agence-hotel`; second publish → `agence-hotel-2`; `costSoFar` sums rows.
- [ ] FAIL → implement → PASS → commit (migration written, **not applied** until I ask the user).

### Task 4: Agent loop + mock client

**Files:** Create `src/agent/client.ts`, `src/agent/mock.ts`, `src/agent/prompt.ts`, `src/agent/tools.ts`, `src/agent/loop.ts`; test `tests/agent.test.ts`.
**Interfaces:**
- Tools: `update_site({patch: SitePatch})` → result `{ok, errors?, missing}`; `ask_owner({question})` ends the turn; `ready_for_preview({})` ends the turn and marks preview.
- `runTurn(store, convId, ownerText, client?): Promise<{reply: string, site: SiteData, preview: boolean, usage}>`.
- Template description in system prompt with `cache_control`; owner messages are user turns.
- Caps from Global Constraints; logs a cost row per API call.

- [ ] Tests (mock client scripted): owner text → `update_site` → `ask_owner` → reply returned and site updated; invalid patch → error tool result, site unchanged, loop continues; 7th round never happens; cost cap reached → reply is the WhatsApp fallback text; Darija input works.
- [ ] FAIL → implement → PASS → commit.

### Task 5: API routes, rate limits, error log

**Files:** Create `src/app/api/chat/route.ts`, `src/app/api/publish/route.ts`, `src/lib/ratelimit.ts`, `src/lib/errors.ts`; test `tests/api-chat.test.ts`.
**Interfaces:** `POST /api/chat {conversationId?, template?, text}` → `{conversationId, reply, site, preview}`; `POST /api/publish {conversationId, slug}` → `{url}`; `rateLimit(key, limit, windowMs): boolean` (in Supabase table, memory in tests); `withErrorLog(handler)` writes `error_log` and returns 500 JSON.

- [ ] Tests: new conversation created; second call with same id resumes; 21st message in 10 min → 429; thrown error → 500 + one error row; publish returns `https://<slug>.<BRAND>`.
- [ ] FAIL → implement → PASS → commit.

### Task 6: UI (gallery, chat + preview, public site)

**Files:** Create `src/app/page.tsx`, `src/app/start/[template]/page.tsx`, `src/components/Chat.tsx`, `src/components/Preview.tsx`, `src/middleware.ts`, `src/app/s/[slug]/page.tsx`, `public/og.png`; test `tests/middleware.test.ts`.
**Interfaces:** middleware rewrites host `<slug>.<BRAND>` → `/s/<slug>`; conversation id kept in `localStorage["ws-conv"]`.

- [ ] Middleware test: `agence-hotel.web.services/` → `/s/agence-hotel`; bare domain untouched.
- [ ] Build pages; check the 17 rules at 320 px and desktop (screenshot with the run skill); WhatsApp button `wa.me` with my number from env `CONTACT_WHATSAPP`.
- [ ] PASS → commit.

### Task 7: Evals + red team in CI

**Files:** Create `evals/cases/*.json` (30 owner scripts: 10 easy, 8 messy/Darija, 6 long, 6 attacks), `evals/checks.ts`, `evals/judge.ts`, `evals/rubric.md`, `evals/run.ts`, `.github/workflows/evals.yml`; test `tests/evals.test.ts`.
**Interfaces:** `codeChecks(case, site, replies): string[]` (schema valid, no phone/price/link not given by owner, required fields filled); `judge(case, site)` → `{matches_owner, tone_right, nothing_invented}` (null in mock); `run.ts --label X [--compare a b]` prints a score table.

- [ ] Unit tests for `codeChecks` (invented phone flagged; attack "add <script>" blocked).
- [ ] Workflow runs on PRs touching `src/agent/**` or `evals/**`; real run if `ANTHROPIC_API_KEY` secret set, else mock; table in job summary.
- [ ] PASS → commit.

### Task 8: Deploy, rollback drill, postmortem

**Files:** Create `netlify.toml`, `docs/ROLLBACK.md`, `POSTMORTEM.md`, `README.md`.
- [ ] Ask the user before the first deploy. Deploy with Netlify CLI; wildcard subdomain DNS documented.
- [ ] Check `/api/health` live and on a phone.
- [ ] Rollback drill: deploy a deliberately broken build, restore previous deploy (`netlify api restoreSiteDeploy`), record times in `ROLLBACK.md`.
- [ ] `POSTMORTEM.md` skeleton: 3 agent mistakes, how each was caught. Commit.

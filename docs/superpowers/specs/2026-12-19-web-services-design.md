# web.services: a site built for you by talking to Claude

One-page spec for the Project 11 capstone. To be reviewed by Hatim before building.

## The user and the problem
Small Moroccan businesses (travel agencies, clinics, shops, restaurants) need a website but
have no time, no designer and no idea what to ask for. Agencies that build sites are slow and
expensive, and DIY builders make the owner do all the work.

**The user:** the owner of a small business. **First client:** my father's travel agency.

## What v1 does
1. The owner opens the web.services site on a phone and sees 3-4 site models (agency, clinic,
   shop, restaurant).
2. They pick one, then chat with Claude on the site. Claude asks about the business, the
   services, the tone ("serious", "warm", "modern"), colours and contact details, one question
   at a time, in Darija, French or English.
3. When it has enough, Claude fills the model: texts, sections, colours, contacts. It
   writes structured data (checked against a schema), never raw HTML, so a site is always
   valid and safe.
4. The owner sees a live preview, asks for changes in the chat ("make it greener", "add
   Hajj 2027"), and approves.
5. The site goes live at `<name>.web.services` (subdomain). A WhatsApp button reaches me.

## What v1 does not do
- No automatic domain purchase: if the owner wants a `.ma` or `.com`, I buy it and point it
  by hand.
- No online payment, no WhatsApp bot (contact only), no free-form HTML from the model.
- No clinics with patient data in v1 (CNDP); a clinic site is a showcase only.

## How it is built
- **Stack:** Next.js + Supabase + Netlify (what I already deploy), TypeScript.
- **Claude:** Claude API (`claude-opus-5-5`), my own agent loop with two tools:
  `update_site(fields)` (validated with zod, only known fields, links on an allowlist) and
  `ask_owner(question)`. Prompt caching on the model description. A hard cap on rounds and on
  cost per conversation; every run logs input, output and cached tokens.
- **Mock mode** (fake Claude client) so tests and CI run without a key, as in the study coach.
- **With Claude Code:** my CLAUDE.md, tests first, my dev-toolkit plugin, the review bot on PRs.
- **Evals in CI** on every PR touching the prompt: 30 owner conversations; code checks first
  (schema valid, no invented phone/price/link, all required fields), then a judge with a
  rubric ("does the site match what the owner said?"). Red-team cases: an owner message
  asking for a script, a foreign link, or another client's data.
- **Ops:** `/api/health`, error logs (Supabase table + Netlify logs), rate limits per IP and
  per conversation, a tested rollback (redeploy the previous Netlify build, written down
  and done once on purpose).

## Done when (from the course)
Live URL that works on a phone; tests and CI green with evals; 3 real owners used it for a
week (my father + 2 from his network) and I fixed what they hit; POSTMORTEM.md with 3
things the agent got wrong; 3-minute demo video.

## Risk
Claude API needs credits, and I have none today. Everything can be built and tested in mock
mode, but the live site and the real eval runs wait on credits (asked Hatim).

## Approaches considered
- **A. Form + I build the site with Claude Code:** no credits needed, but not the product.
  Rejected: the product *is* Claude talking with the owner.
- **B. Claude chat on the site fills a model (chosen):** safe output, testable, real product.
- **C. Claude writes full HTML per client:** most freedom, but unsafe and hard to evaluate.
- **WhatsApp chat** instead of site chat: needs Meta approval and per-message cost; v2.

## Left to the builder
Exact model fields per template, chat UI details (following my 17 design rules), the
subdomain setup on Netlify, the judge rubric wording.

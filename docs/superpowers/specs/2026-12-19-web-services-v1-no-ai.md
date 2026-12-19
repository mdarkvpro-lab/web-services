# web.services v1: a website for your business in 48 hours

One-page spec for the Project 11 capstone, for review by Hatim. It replaces the earlier spec
(`2026-12-19-web-services-design.md`), which needed the Claude API. That spec is now the plan for v2.

**Live:** https://web-services-ma.netlify.app · **Repo:** https://github.com/mdarkvpro-lab/web-services

## The user and the problem
Small Moroccan businesses (travel agencies, restaurants, practices, shops) need a website.
Their customers look for them online and on WhatsApp. They have no time, no designer and no
budget for an agency, and do-it-yourself builders make them do all the work.

**User:** the owner of a small business, usually on a phone, writing in French, Arabic or Darija.
**First client:** my father's travel agency (GoodFly). Two more agencies from his network for the test week.

## What v1 does
1. The owner opens the site (French, Arabic right to left, or English), sees four templates,
   real sites we built (GoodFly), and our Anthropic certifications.
2. They pick a template and fill a short form: name, tagline, about, services, phone, address.
3. The request lands in the admin. I see it on the dashboard (to do, this week, live sites,
   errors), contact the owner on WhatsApp, edit the text with them, and press **Publier**.
4. Their site is live at `/s/<name>` in the template's style, with WhatsApp and call buttons.
   I can hide it again in one click.

## What v1 does not do
- No AI chat with the owner (v2, when API credits exist; the v2 spec is ready).
- No custom domains or subdomains yet (`<name>.web.services` needs a bought domain).
- No online payment, no owner login (I edit for them), no patient data for practices.

## How it is built
- Next.js 16 + TypeScript on Netlify, Supabase Postgres (own project, row level security on,
  no policies: only the server with the service-role key can read or write).
- Every input goes through one set of rules (phone normalised to `+212…`, lengths capped,
  markup removed), shared by the public form and the admin, and repeated as database checks.
- Admin: one password from the environment, signed HttpOnly cookie, 7-day expiry.
- Abuse: 5 requests per 10 minutes per client (IP stored as a keyed hash), honeypot field.
- Ops: `/api/health` (checks the database), errors logged to a table and shown on the
  dashboard, security headers, rollback by restoring the previous Netlify deploy
  (`scripts/rollback.sh`, drill done: back to healthy in 4.8 s, see `docs/ROLLBACK.md`).
- Tests first with Vitest (33 tests: rules, auth, storage, dashboard numbers), CI on GitHub
  Actions (typecheck, tests, build), browser checks at phone and desktop width.

## Done when (course)
Live URL works on a phone ✅ · tests and CI green ✅ · three real owners use it for a week and
I fix what they hit · `POSTMORTEM.md` ✅ · three-minute demo video.

## Risks
- The test week depends on my father's network answering in time.
- The admin login throttle is per server instance on Netlify, so it is weaker than it looks;
  the password must be long and random.

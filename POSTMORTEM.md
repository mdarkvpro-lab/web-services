# Postmortem: building web.services with Claude Code

Three things the agent got wrong while building v1, how each was caught, and what changed.
A few smaller ones follow.

## 1. Global CSS leaked into new pages, three times

**What happened.** The first version had a global stylesheet with generic class names
(`.hero`, `.card`, `.bar`). Each new page reused those names for something else:
- the three style previews got white cards on a dark page and lost their side padding on phones;
- the dark home page got a pale blue hero band;
- the dashboard chart showed a bar on days with zero requests, and the phone layout was
  pushed off screen, because `.bar` was also the fake browser bar of the home page demo.

The agent said the pages were ready before looking at them the first time.

**How it was caught.** Screenshots at 1280 px and 360 px, read by the agent before reporting.
Each leak was visible in the image; none of them showed in the tests or the build, and the
"no sideways scroll" check passed every time.

**What changed.** Page-specific class names (`.bf` for chart bars), scoped resets under each
page's root class, and a rule for this project: no UI change is reported done until its
screenshots at both widths have been looked at.

## 2. The live database key did not work, and the check that proved it almost wasn't run

**What happened.** The Supabase CLI listed two server keys. The agent took the new
`sb_secret_…` key. The CLI returns it masked, so the value was useless, and every server
call would have failed with "Invalid API key" once deployed.

**How it was caught.** Before deploying, the agent tested three calls by hand: public key
read, public key write, server key read. The first two were meant to fail (they did, 401).
The third also failed, which showed the key was wrong, not the security.

**What changed.** The server uses the legacy `service_role` key, set straight from the CLI into
Netlify without being printed. After the deploy, `/api/health` reports `"store":"supabase"`,
and a browser test runs the full flow on the live site (form, admin, publish, hide).

## 3. The agent read a question as an order and wrote the wrong spec

**What happened.** I wrote "darori claude API !!!", meaning "is the Claude API really
required?". The agent read it as "the API is required", wrote a full spec and plan for the
AI version, and asked to start building. That version needs paid API credits I don't have.

**How it was caught.** I asked again ("wach darori khasni API?"). The agent then answered the
real question: yes, a server that talks to clients needs the API, and a Pro subscription
cannot be used for that.

**What changed.** We built a no-AI v1 first as a quick test, decided after seeing it, and
kept the AI spec as v2. Lesson for me: write the question as a question. Lesson for the agent:
when a short message can be read two ways and the two lead to different builds, ask.

## Smaller ones
- **Rate limit trusts a header.** It reads the client IP from `x-nf-client-connection-ip`,
  which Netlify sets. On the local test server anyone can send that header and skip the limit.
  Found in review; fine in production, noted in the code.
- **Arabic-only business names** give the slug `site`, `site-2`… Found by a test that was
  written to check it. The admin must rename these by hand for now.
- **A restart that didn't restart.** `pkill -f "next start"` matched the agent's own shell and
  killed it; the next start failed because the old server still held the port, so new pages
  returned 404. Caught from the server log (`EADDRINUSE`); the agent now stops the server by
  its process id.
- **Login throttle is per instance.** On Netlify each function instance counts bad passwords
  on its own and forgets on restart, so the 5-tries limit is weaker than it looks. Not fixed
  yet; the real protection is a long random password.

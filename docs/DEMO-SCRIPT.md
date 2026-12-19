# Demo video script (3 minutes)

Record the screen at 30 fps, 1920×1080, browser zoom 110 %. Use a phone (or the browser's
phone view, 390 px) for the parts marked 📱. Talk calmly; the narration is about 380 words.

Before recording:
- Empty the database of test requests, or keep one clean example.
- Log out of `/admin`, so the login shows.
- Open in tabs: the home page (`/fr`), WhatsApp Web, GitHub repo, the Actions tab, a terminal.

---

## 0:00 – 0:20 · The problem
**Show:** home page `/fr`, top of the page, slow scroll to the chat demo.

> Bzzaf dyal l-commerces sghar f Lmaghrib ma 3ndhomch site. Clients kaygoglo 3lihom w
> kaymchiw l chi wa7ed akhor. Agence kat-tleb bzzaf dyal lflouss w l-we9t.
> web.services kaybni lik site professionnel f 48 sa3a: khtar model, goul lina chkoun nta, w safi.

## 0:20 – 0:45 · Trust: real work, three languages
**Show:** scroll to "Nos réalisations" (GoodFly), then the badges. Click **العربية** in the
header (the page flips right to left), then **EN**, then back to **FR**.

> Hada site li bnina l GoodFly, agence dyal safar f Rabat-Salé, live daba. W hadou certifications
> dyalna men Anthropic. Site kayn b l-français, b l-3arbiya men limen l lisar, w b l-anglais.

## 0:45 – 1:20 · The owner's side 📱
**Show (phone):** tap a template (Agence de voyage). Fill the form: name "Atlas Voyages",
tagline, two services, phone `06 12 34 56 78`. First type a wrong number (`123`) and send,
to show the error. Fix it and send. Show the thank-you page and tap the WhatsApp button.

> Mol l-agence kaykhtar model w kay3ammer formulaire f telephone. Ila ghlet f numéro, kaygoulih.
> Mli ysift, kayji l page dyal merci, w y9der yhder m3ana direct f WhatsApp.

## 1:20 – 2:05 · My side: the admin
**Show:** `/admin` → login. Dashboard: point at "À traiter", the daily chart (hover today),
"En attente". Click the new request → edit page: improve the tagline, save. Back to
"Demandes" → **Publier**. Click the site link.

> Hna l-admin. Kanchouf ch7al men demande khassni ntraiti, w l-9dima fihom. Kan7ell demande,
> kan9adda m3a mol l-agence f WhatsApp, kanbeddel texte, w kanpublier b click.

## 2:05 – 2:30 · The result 📱
**Show (phone):** the client site `/s/atlas-voyages`: hero, services, contact, WhatsApp button.
Then on the computer: "Masquer" in the admin, reload the site → page not found. "Publier" again.

> Hada site dyal client, b style dyal agence, m3a bouton WhatsApp w appel. W ila bghit nw9fo,
> click wa7ed w kaytsedd.

## 2:30 – 2:55 · How it's built, and safe
**Show:** GitHub Actions run (green), then in the terminal:
`curl https://web-services-ma.netlify.app/api/health`, then `docs/ROLLBACK.md` and
`POSTMORTEM.md` on GitHub (scroll, don't read).

> Mbni b Next.js w Supabase, b 33 test w CI f kol push. Database msdouda: ghir serveur li y9der
> y9ra. Kayn health check, rate limit, logs dyal erreurs, w rollback jerrebnah: rja3 f 5 tawani.
> W f POSTMORTEM ktebna 3 ghalatat dyal l-agent w kifach chednahom.

## 2:55 – 3:00 · Close
**Show:** home page, the final call to action.

> web.services. Site dyalek wajed f 48 sa3a. Jerrbo daba.

---

Checklist after recording: the video is under 3:10, the admin password is never on screen,
no real customer phone numbers are visible, sound is clear. Upload as unlisted (YouTube or
Drive) and paste the link in the course form.

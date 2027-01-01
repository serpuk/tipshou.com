# tipshou.com

The static site **tipshou.com**: the waitlist page for **Tip & Shou** (guests tip the staff of hotels, apartments,
restaurants, bars, clubs, salons and any other place with a QR code). PUBLIC repo — never commit secrets. Own Vercel project; deploys
`main` automatically.

- `index.html` (hero, "how it will work", waitlist form), `privacy.html` (waitlist only), `404.html`, `robots.txt`,
  `sitemap.xml`, `llms.txt`, `icon.svg`, `vercel.json` (www → apex, security headers).
- The form posts to the backend `https://shou-backend.vercel.app/api/tip-waitlist` (shou-backend `api/tip-waitlist.js`,
  table `tip_waitlist`; CORS allows tipshou.com only). Fields: email, kind, venue, city, consent (required), `website` =
  honeypot. The backend never sends email.
- **Tipping is NOT built** and nothing on the page may suggest it works today: money to staff needs a licensed payment
  partner (Mollie Connect stays TESTMODE / parked) and the legal memo (shou-backend docs, board #138). No fees, payout
  times or "trusted by" claims until then.
- **tipshou.com/<slug> → 301 theshou.com/tips/<slug>** (2026-12-31, vercel.json; the query, e.g. `?team=`, travels along; an unknown slug gets theshou.com's own
  "not available" page). Redirects run BEFORE files on Vercel, so a new page here (`/about`) must be added to the pattern's exclusions; names with a dot
  (robots.txt) never match. The two "set up" buttons → theshou.com/start?kind=restaurant and ?kind=other (any place sets up a draft since 2027-01-01, owner; guests can't pay a tip until the owner
  switches online tips on). `node check.js` checks the pattern, the links and the inline script.
- No analytics or cookies (the privacy note says so — change both together). Check pages at 375 px (no horizontal
  overflow) and syntax-check the inline script after editing.
- Workflow, commit trailer and the nightly-build rules: shou-backend CLAUDE.md. Project knowledge: shou-backend
  `docs/project-notes.md`.
- **French, Dutch, German (2027-01-02, owner: one page per language, not per country):** `fr.html`, `nl.html`, `de.html` are WRITTEN by `node marketing/build.js` from index.html +
  `marketing/<lang>.json` (English text = the key; needs playwright; `--check` = up to date, `--keys` = the texts). Never edit them by hand; a changed English sentence = its three
  translations + a build in the same PR. `marketing/build.js` is a copy of theshou.com's `.github/marketing/build.js` (keep in step). `noindex` until a native speaker has read a language:
  then add it to `INDEXED` and to sitemap.xml. No redirect by country: a language menu + one line on the English page (nothing stored). `/fr`, `/nl`, `/de` are left out of the slug redirect.

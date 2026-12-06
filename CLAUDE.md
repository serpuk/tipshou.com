# tipshou.com

The static site **tipshou.com**: the waitlist page for **Tip & Shou** (guests tip the staff of hotels, apartments,
restaurants, bars, clubs and any venue with a QR code). PUBLIC repo — never commit secrets. Own Vercel project; deploys
`main` automatically.

- `index.html` (hero, "how it will work", waitlist form), `privacy.html` (waitlist only), `404.html`, `robots.txt`,
  `sitemap.xml`, `llms.txt`, `icon.svg`, `vercel.json` (www → apex, security headers).
- The form posts to the backend `https://shou-backend.vercel.app/api/tip-waitlist` (shou-backend `api/tip-waitlist.js`,
  table `tip_waitlist`; CORS allows tipshou.com only). Fields: email, kind, venue, city, consent (required), `website` =
  honeypot. The backend never sends email.
- **Tipping is NOT built** and nothing on the page may suggest it works today: money to staff needs a licensed payment
  partner (Mollie Connect stays TESTMODE / parked) and the legal memo (shou-backend docs, board #138). No fees, payout
  times or "trusted by" claims until then.
- No analytics or cookies (the privacy note says so — change both together). Check pages at 375 px (no horizontal
  overflow) and syntax-check the inline script after editing.
- Workflow, commit trailer and the nightly-build rules: shou-backend CLAUDE.md. Project knowledge: shou-backend
  `docs/project-notes.md`.

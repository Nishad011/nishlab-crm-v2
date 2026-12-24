# Nishlab CRM v2 (demo build)

Single-page CRM built from the 12 UI designs (Dashboard, Leads, Add Lead, Enquiries, Follow-ups, Admissions, Students, Payments, Campaigns, Reports, Templates, Settings).
Vanilla JS, no build step. **Demo mode**: sample data lives in browser localStorage (`nlcrm2.v1`). Use "Reset demo data" in the top banner.

## Clean URLs (no `#`, no `.html`)
`/`, `/leads`, `/leads/new`, `/enquiries`, `/follow-ups`, `/admissions`, `/students`, `/payments`, `/campaigns`, `/reports`, `/templates`, `/settings`

Must be served from a domain root (assets use `/assets/...`).
- GitHub Pages: `404.html` is a copy of `index.html` (SPA fallback).
- Apache/BigRock: `.htaccess` rewrites unknown paths to `index.html`.

## Run locally
`python3 -m http.server` does NOT do SPA fallback. Use any SPA-aware server, or open `/` and navigate via links.

## Phase 2 (not done yet)
- Firebase (project nishlab-lms): Auth + Firestore replacing `NL.Store.load/save` in `assets/data.js`
- Import real leads/students from the old CRM and WhatsApp lists
- Real integrations (WhatsApp, email, payment gateway) — currently flags only
- Team/Interns, Quiz, Sprint, Workshop modules
- Deploy to crm2.nishlabcreations.online (domain not touched yet)

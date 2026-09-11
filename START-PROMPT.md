# Prompt for a dedicated implementation conversation

Copy everything below the separator into a new Cursor conversation opened from
`~/projects/tool-password-generator`.

---

You are implementing **Password Generator** in the private repository
`tool-password-generator` at `~/projects/tool-password-generator` in Ubuntu/WSL.

Goal: Phase 0 / first generate-and-copy slice per `IMPLEMENTATION-PLAN.md`.

Read `README.md`, `IMPLEMENTATION-PLAN.md`, and every file under `docs/`.
Treat them as the source of truth.

Hard constraints:

- Next.js App Router + TypeScript + Tailwind CSS + Netlify
- Git origin remains `https://github.com/AlexandruJungean/tool-password-generator.git`
- Production domain: `https://password.alexjungean.com`
- Generation is 100% client-side with `crypto.getRandomValues`
- Never use `Math.random` for secrets
- Never send a generated password to a server, logger, or analytics
- Do not build a vault, account, or cloud sync
- Current stable npm versions; no invented versions
- Branding: alexjungean.com tokens; footer per `docs/FOOTER-REQUIREMENT.md`
- Copy chrome from `~/projects/tool-compression`: `SiteHeader`, `SiteFooter`, `globals.css` tokens, `.page-shell` (113.75rem), fonts, logos
- Same colors and layout as the matured tools; no unique product palette
- Homepage is the tool (`h1.sr-only`). No SEO landing or FAQ above the UI
- Other tools → `https://alexjungean.com/tools`
- Follow `docs/SHARED-SUITE.md` and `docs/UX-AND-INTERACTION.md`

Approved MVP: page load generates a strong password → Copy password is
primary and attached to the field → options stay visible.

Inspect the repo before editing. Update `docs/CURRENT-STATE.md`. Do not
commit unless I ask.

---

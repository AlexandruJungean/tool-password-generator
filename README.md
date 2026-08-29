# Password — Generator

A planned local password generator. Strong defaults on the first viewport.
Nothing leaves the browser.

**Planned URL:** <https://password.alexjungean.com>
**Local WSL path:** `~/projects/tool-password-generator`
**GitHub:** `git@github.com:AlexandruJungean/tool-password-generator.git`
**Status:** planning/documentation scaffold; application code is not started

> Generate a strong password. Copy it. Leave.

## Approved MVP

- Homepage shows a generated password immediately. No account, no form to
  start.
- Primary action is **Copy**. Secondary is **Generate another**.
- Default: 20 characters, upper + lower + digits + symbols, ambiguous
  characters excluded (`0O1lI`).
- Entropy comes from `crypto.getRandomValues` only. Never `Math.random`.
- Advanced (collapsed): length, character classes, include/exclude ambiguous,
  passphrase mode (wordlist).
- No server route that receives or stores the password.
- No password manager, vault, or sync.


## Suite chrome

Copy header, footer, tokens, and `.page-shell` from matured `tool-compression`. See [docs/SHARED-SUITE.md](docs/SHARED-SUITE.md). UX on `/` first; list on [alexjungean.com/tools](https://alexjungean.com/tools) only after the app is live.
## Stack

Next.js App Router, TypeScript, Tailwind CSS, Netlify. Fully client-side.
No Supabase and no R2 in MVP. Git origin stays SSH.

## Read first

1. [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)
2. [START-PROMPT.md](START-PROMPT.md)
3. [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md)
4. [docs/UX-AND-INTERACTION.md](docs/UX-AND-INTERACTION.md)
5. [docs/SHARED-SUITE.md](docs/SHARED-SUITE.md)
6. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
7. [docs/SECURITY-AND-PRIVACY.md](docs/SECURITY-AND-PRIVACY.md)
8. [docs/BRANDING-AND-DESIGN-SYSTEM.md](docs/BRANDING-AND-DESIGN-SYSTEM.md)
9. [docs/FOOTER-REQUIREMENT.md](docs/FOOTER-REQUIREMENT.md)
10. [docs/SEO-AND-CONTENT.md](docs/SEO-AND-CONTENT.md)
11. [docs/TESTING-AND-QUALITY.md](docs/TESTING-AND-QUALITY.md)
12. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
13. [docs/ROADMAP.md](docs/ROADMAP.md)
14. [docs/CURRENT-STATE.md](docs/CURRENT-STATE.md)

```bash
cd ~/projects/tool-password-generator
cursor .
```

Paste `START-PROMPT.md` into a dedicated conversation to begin Phase 0.

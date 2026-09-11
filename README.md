# Password Generator

A browser-local password and passphrase generator. Strong defaults on the
first viewport. Nothing leaves the browser except an optional five-character
HIBP hash prefix.

**URL:** <https://password.alexjungean.com>
**Local WSL path:** `~/projects/tool-password-generator`
**GitHub:** `https://github.com/AlexandruJungean/tool-password-generator.git`
**Status:** production live at the password subdomain

> Generate a strong password. Copy it. Leave.

## What ships

- Homepage shows a generated password after hydrate. No account, no form to
  start. The static HTML is a placeholder so the secret is never in the
  artifact.
- Primary action is **Copy password**, attached to the generated field.
- Default: 20 characters, upper + lower + digits + symbols, ambiguous
  characters excluded (`0O1lI`).
- Entropy comes from `crypto.getRandomValues` only. Never `Math.random`.
- Options stay visible: length (6–128), character classes, exclude ambiguous,
  how many (1–10), passphrase mode (4–12 local wordlist words).
- Optional k-anonymity breach check: SHA-1 in the browser, first five hex
  characters to `api.pwnedpasswords.com`, never the password.
- No server route that receives or stores the password.
- No password manager, vault, or sync.

## Suite chrome

Header, footer, tokens, and `.page-shell` match `tool-compression`. See
[docs/SHARED-SUITE.md](docs/SHARED-SUITE.md). Listing on
[alexjungean.com/tools](https://alexjungean.com/tools) is a change in
`alexandru-jungean-website`, not this repo.

## Stack

Next.js App Router, TypeScript, Tailwind CSS, Netlify static export.
No Supabase and no R2. Git origin stays HTTPS.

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
npm install
npm run lint
npm run typecheck
npm test
npm run build
npm run dev
```

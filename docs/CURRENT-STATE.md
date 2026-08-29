# Current state

**Date:** 2026-08-29
**Stage:** Phase 1 generate-and-copy slice is implemented locally; production is not live

| Item | Status |
|---|---|
| GitHub | private `AlexandruJungean/tool-password-generator` |
| Local path | `~/projects/tool-password-generator` |
| origin | `git@github.com:AlexandruJungean/tool-password-generator.git` |
| Suite chrome | copied from `tool-compression` |
| App | Next.js static export; `/` generates and copies in the browser |
| Generator | `crypto.getRandomValues` + rejection sampling; unit-tested |
| Advanced | collapsed; length, classes, ambiguous, passphrase |
| Legal | `/privacy`, `/terms`, `/cookies`, `/legal` |
| Netlify / DNS | not provisioned |
| Production URL | planned `https://password.alexjungean.com` |

Lint, typecheck, unit/component tests, and `npm run build` pass. Playwright e2e is written but needs a local Chromium + WSL libs install. A static server is available at `http://127.0.0.1:3000` after `npm run build && npm start`.

Next: Phase 3 (`password.alexjungean.com`) after a Netlify site exists. Do not list a dead Open link on alexjungean.com/tools until the app is live.

# Current state

**Date:** 2026-08-30
**Stage:** Production serves Password Generator with multi-generate, passphrase
word count, and optional HIBP check
**Next action:** merge
[alexandru-jungean-website#4](https://github.com/AlexandruJungean/alexandru-jungean-website/pull/4)
so Password Generator appears on `https://alexjungean.com/tools`.

| Item | Status |
|---|---|
| GitHub | private `AlexandruJungean/tool-password-generator` |
| Local path | `~/projects/tool-password-generator` |
| origin | `https://github.com/AlexandruJungean/tool-password-generator.git` |
| Suite chrome | copied from `tool-compression` |
| App | Next.js static export; `/` generates and copies in the browser |
| Netlify site | `password-alexjungean` (`376001ea-c5ef-47c1-be58-c58acaa9fa6f`) |
| Production URL | `https://password.alexjungean.com` |
| Default Netlify URL | `https://password-alexjungean.netlify.app` |
| Published deploy | `6a934f4b55a6495dcce5dc61` (exact local `out/`, no Netlify rebuild) |
| Git-triggered builds | not connected |
| GitHub Actions | `.github/workflows/ci.yml` on `origin/main`; CI only, no deploy |
| Supabase / R2 | not provisioned |
| Search Console | verified by you |
| Suite index | PR open: [alexandru-jungean-website#4](https://github.com/AlexandruJungean/alexandru-jungean-website/pull/4); not live until merge |

The live site is a restore of the smoked draft, not a second upload and not a
host rebuild. The exact-artifact steps are in `docs/DEPLOYMENT.md`.

## Production evidence

| Check | Result |
|---|---|
| Draft smoke | pass — `https://6a934f4b55a6495dcce5dc61--password-alexjungean.netlify.app` |
| Restore of that deploy ID | published 2026-08-29T21:30:28Z |
| `https://password.alexjungean.com` smoke | pass |
| Title | `Password Generator - Tool - by Alexandru Jungean` |
| HTTP → HTTPS | 301 to `https://password.alexjungean.com/` |
| CSP | this origin plus `https://api.pwnedpasswords.com` for the opt-in check |
| Generated secret in HTML | not present (placeholder only; CSPRNG runs in the browser) |

Smoke is HTTP-only: no script execution and no generated secret in requests.

## Exact-artifact path used

1. `npm run build` locally → `out/`
2. `netlify deploy --dir=out --no-build --site password-alexjungean` (draft)
3. `POST /api/v1/sites/{site_id}/deploys/{deploy_id}/restore`
4. Confirm `https://password.alexjungean.com` is that restore

## Local checks (2026-08-30)

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 16 files, 61 tests pass |
| `npm run build` | pass (re-run after this change before e2e) |
| `npm run test:e2e` | local e2e rebuilds `out/` first |
| `npm run smoke` | pass against the draft and production |

## Open gates

1. Merge [alexandru-jungean-website#4](https://github.com/AlexandruJungean/alexandru-jungean-website/pull/4)
   so Password Generator is listed on `https://alexjungean.com/tools`

# Current state

**Date:** 2026-08-30
**Stage:** Production serves the Password Generator artifact
**Next action:** none required in this repo. List the tool on `alexjungean.com/tools` when you want.

| Item | Status |
|---|---|
| GitHub | private `AlexandruJungean/tool-password-generator` |
| Local path | `~/projects/tool-password-generator` |
| origin | `git@github.com:AlexandruJungean/tool-password-generator.git` |
| Suite chrome | copied from `tool-compression` |
| App | Next.js static export; `/` generates and copies in the browser |
| Netlify site | `password-alexjungean` (`376001ea-c5ef-47c1-be58-c58acaa9fa6f`) |
| Production URL | `https://password.alexjungean.com` |
| Default Netlify URL | `https://password-alexjungean.netlify.app` |
| Published deploy | `6a934d5da8d5e29d947fbecf` (exact local `out/`, no Netlify rebuild) |
| Git-triggered builds | not connected |
| GitHub Actions | not added |
| Supabase / R2 | not provisioned |
| Search Console | verified by you |
| Suite index | you will add the Open row when you want |

The live site is a restore of the smoked draft, not a second upload and not a
host rebuild. The exact-artifact steps are in `docs/DEPLOYMENT.md`.

## Production evidence

| Check | Result |
|---|---|
| Draft smoke | pass — `https://6a934d5da8d5e29d947fbecf--password-alexjungean.netlify.app` |
| Restore of that deploy ID | published 2026-08-29T21:23:12Z |
| `https://password.alexjungean.com` smoke | pass |
| `https://password-alexjungean.netlify.app` smoke | pass |
| HTTP → HTTPS | 301 to `https://password.alexjungean.com/` |
| TLS | existing `*.alexjungean.com` certificate |
| Title | `Password Generator - Tool - by Alexandru Jungean` |
| Security headers | CSP, `nosniff`, `X-Frame-Options: DENY` present |
| Indexing | pages are indexable; `robots.txt` allows `/` and points to `sitemap.xml` |
| Sitemap | `https://password.alexjungean.com/sitemap.xml` (`/`, `/privacy`, `/terms`, `/cookies`, `/legal`) |
| Legal routes | `/privacy`, `/terms`, `/cookies`, `/legal` return 200 |
| Generated secret in HTML | not present (placeholder only; CSPRNG runs in the browser) |
| Search Console DNS TXT | present on `password.alexjungean.com` |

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
| `npm test` | 9 files, 24 tests pass |
| `npm run build` | pass — `out/` includes `_headers` and the four legal routes |
| `npm run test:e2e` | 6 passed |
| `npm run smoke` | pass against production and the default host |

## Open gates

1. List Password Generator on `https://alexjungean.com/tools` when you want
2. GitHub workflows — not authorized

# Current state

**Date:** 2026-08-29
**Stage:** Production is live on the password subdomain
**Next action:** click Verificați in Search Console, then submit `https://password.alexjungean.com/sitemap.xml`. Hide/reveal is in the repo; production still serves the previous artifact until the next exact-artifact restore.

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
| Published deploy | `6a933b9e5948c8230f36d438` (exact local `out/`, no Netlify rebuild) |
| Git-triggered builds | not connected |
| GitHub Actions | not added |
| Supabase / R2 | not provisioned |

The live site is a restore of the smoked draft, not a second upload and not a
host rebuild. The exact-artifact steps are in `docs/DEPLOYMENT.md`.

## Production evidence

| Check | Result |
|---|---|
| Draft smoke | pass — `https://6a933b9e5948c8230f36d438--password-alexjungean.netlify.app` |
| Restore of that deploy ID | published 2026-08-29T20:10:19Z |
| `https://password.alexjungean.com` smoke | pass |
| `https://password-alexjungean.netlify.app` smoke | pass |
| HTTP → HTTPS | 301 to `https://password.alexjungean.com/` |
| TLS | existing `*.alexjungean.com` certificate |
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
4. Assign `password.alexjungean.com` on the dedicated site (Netlify DNS already managed the apex)

## Local checks (2026-08-29)

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 9 files, 23 tests pass; Hide/Show plus copy-while-hidden added |
| `npm run build` | pass — `out/` includes `_headers` and the four legal routes |
| `npm run test:e2e` | 6 passed (Chromium + existing WSL sysroot on `LD_LIBRARY_PATH`) |
| `npm run smoke` | pass against `https://password.alexjungean.com` |

## Open gates

1. Click **Verificați** in Search Console, then add `https://password.alexjungean.com/sitemap.xml`
2. Merge [alexandru-jungean-website#3](https://github.com/AlexandruJungean/alexandru-jungean-website/pull/3) to list Password on `/tools`
3. GitHub workflows — not authorized
4. Exact-artifact restore after Hide/reveal if you want it live

# Deployment

Production is live at `https://password.alexjungean.com`. Git-triggered Netlify
builds stay disconnected. GitHub Actions run lint, typecheck, tests, build, e2e, and
production smoke. They do not deploy. Production stays an exact-artifact restore. Live site
IDs and the published deploy are in `docs/CURRENT-STATE.md`.

## Exact artifact

The app is a static export (`output: "export"`). `npm run build` writes an
immutable `out/` directory. Preview and production must upload those bytes.
A deploy that runs a host build is prohibited.

1. Draft upload: `netlify deploy --dir=out --no-build --site password-alexjungean`
2. Smoke the draft URL (HTTP only; no script).
3. Promote the same deploy ID:
   `POST /api/v1/sites/{site_id}/deploys/{deploy_id}/restore`
4. Confirm `https://password.alexjungean.com` is that restore, not a second upload.

`netlify deploy --prod` creates a new production deploy. Prefer restore of the
already-smoked draft so production is the same bytes.

`netlify.toml` sets `ignore = "exit 0"` so an accidental Git connection skips
the build. Keep Git builds and auto-publish disabled in the Netlify UI.

Do not provision Supabase, object storage, analytics, or upload credentials.
Never send a generated password to Netlify logs, analytics, or a server route.

## Local rehearsal

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm start` serves `out/` with Netlify-style clean URLs, `404.html`, and
`public/_headers`. It does not run Next.js.

HTTP-only smoke (no script, no generated secret):

```bash
npm run smoke
BASE_URL=https://<draft>--password-alexjungean.netlify.app npm run smoke
```

## DNS

`password.alexjungean.com` is a managed NETLIFY record on the `alexjungean.com`
zone. TLS uses the existing `*.alexjungean.com` certificate. HTTP 301s to HTTPS.

## Git remote

```text
git@github.com:AlexandruJungean/tool-password-generator.git
```

In a fresh WSL session, unlock the passphrase-protected key before Git:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Do not replace `origin` with HTTPS.

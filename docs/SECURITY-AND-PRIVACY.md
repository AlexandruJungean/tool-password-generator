# Security and privacy

## Threats

Weak RNG, modulo bias, leaking the password to logs/analytics/referrers,
XSS that reads the DOM secret, shoulder-surfing on a shared screen.

## Controls

- `crypto.getRandomValues` only; rejection sampling for charset mapping
- No `/api` that accepts or returns the generated secret
- No analytics, error reporting, or telemetry
- Optional HIBP check is k-anonymity only: SHA-1 in the browser, first five
  hex characters to `api.pwnedpasswords.com`, never the password or full hash
- CSP: `script-src 'self'` plus per-build hashes for Next inline flight
  scripts (no `'unsafe-inline'`). `connect-src` allows this origin and
  `api.pwnedpasswords.com`. HSTS (`max-age=31536000`) is in the artifact.
- Password node is not an `<input type="password">` that browsers offer
  to save as the user's account password by accident. Use a read-only
  presentation plus an explicit Copy.
- Hide/reveal toggle for shoulder surfing; Copy still writes the real secret
- Clipboard API first; if it fails, copy from the visible node, then a
  transient input that is emptied and removed. Optional 30s clipboard
  clear is session-only (no storage).

## Non-goals

Remote strength scoring, cloud backup, sync across devices.

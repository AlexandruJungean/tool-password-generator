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
- CSP that blocks unexpected script
- Password node is not an `<input type="password">` that browsers offer
  to save as the user's account password by accident. Use a read-only
  presentation plus an explicit Copy.
- Hide/reveal toggle for shoulder surfing; Copy still writes the real secret

## Non-goals

Remote strength scoring, cloud backup, sync across devices.

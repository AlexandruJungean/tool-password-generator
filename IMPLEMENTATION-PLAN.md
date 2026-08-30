# Password — implementation plan

**Repository:** `tool-password-generator`
**Production domain:** `https://password.alexjungean.com`
**Status:** production live at https://password.alexjungean.com
**Updated:** 2026-08-30

## 1. Product decision

Build a browser-local password and passphrase generator with strong defaults
on the first viewport. This is not a password manager. An optional
k-anonymity breach check can run in the browser.

## 2. MVP scope

- Client generation after hydrate. Static HTML is a non-breaking space
  placeholder so the artifact never contains a secret.
- Copy to clipboard with a short “Copied” confirmation.
- Generate another without changing options.
- Default policy: length 20; A–Z, a–z, 0–9, symbols; exclude `0 O 1 l I`.
- Guarantee at least one character from each enabled class.
- Visible options: length slider (6–128), class toggles, ambiguous
  toggle, how many (1–10), passphrase mode (4–12 words, separator `-`).
- Honest entropy/strength hint from the actual policy. Passphrase mode
  warns while it is weaker than Strong.
- Optional HIBP check: prefix only, abort in-flight checks on regenerate.
- Legal pages: `/privacy`, `/terms`, `/cookies`, `/legal`.

## 3. Explicit non-goals

- Accounts, saved passwords, or browser extension.
- Sending the password to any API (including “strength APIs”).
- Have I Been Pwned only as an opt-in k-anonymity check (never send the password).
- Pronounceable-but-weak “smart” generators that reduce entropy silently.
- SMS, email, or QR export of the secret.

## 4. Routes

- `/` — generator
- `/privacy`, `/terms`, `/cookies`, `/legal`
- No `/api/*` that accepts a password

## 5. Technical boundaries

- One typed generator module, unit-tested, used only from the client.
- CSPRNG: `crypto.getRandomValues` with rejection sampling so charset
  modulo bias does not appear.
- Wordlist for passphrase mode is bundled locally (EFF-style short list
  or equivalent; license must allow it). No hyphenated words.
- Clipboard: `navigator.clipboard.writeText` with a visible fallback.

## 6. Phases

### Phase 0

Generator contract, default policy, test vectors, UX contract. This repo
starts with those contracts.

### Phase 0.5 — shared chrome

Copy `SiteHeader`, `SiteFooter`, `.page-shell`, tokens, and fonts from `tool-compression` before product UI. See `docs/SHARED-SUITE.md`. Do not design a different shell for SEO.

### Phase 1

Next.js scaffold, homepage generate + copy, visible options.

### Phase 2

Passphrase mode, strength copy, legal pages, footer tests.

### Phase 3

`password.alexjungean.com` after tests pass.

## 7. Definition of done

- First client paint shows a password; Copy works; options stay visible.
- Tests prove CSPRNG path and “one of each class”.
- No network request contains the generated secret.
- Footer contract passes. Lint, typecheck, tests, and build pass.

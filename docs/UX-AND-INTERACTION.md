# UX and interaction contract

**Status:** normative for Phase 1

## Shared chrome

Use `SiteHeader` + `main.page-shell` + `SiteFooter` from `tool-compression`. Container `max-width: 113.75rem`. Visible title is the header product name. The first viewport is the tool, not a marketing or SEO block. See `docs/SHARED-SUITE.md`.


## Objective

**Open page → copy a strong password.** Options stay visible.

## First viewport

```text
Compact header
H1 + one-line promise
Password field with Hide, Generate another, and Copy password
Strength hint
Visible options: length, classes, ambiguous, passphrase
```

Focus Copy password after first generation.
Do not require a click before the first password exists.

## Options

- How many (1–10). Extra rows have Copy only. Hide and Generate another
  live on the primary field and apply to every secret.
- Length (6–128). Current value is a number field beside the slider.
- Presets: Default, Bank (12, no symbols), PIN (6 digits), Wi-Fi (16),
  Alphanumeric (16, no symbols)
- A–Z / a–z / 0–9 / symbols
- Exclude ambiguous; optional extra excluded characters
- Passphrase mode (4–12 words; warn while weaker than Strong)
- Optional Check known breaches, with a one-line k-anonymity note
- Tool chrome is English or Romanian (session toggle; follows `navigator`
  on first paint; no storage)

Changing an option regenerates immediately. Invalid combo (no classes
selected) shows an inline error and keeps the last valid password.

## States

`ready → copied | regenerated | invalid-options`

Copied feedback lasts about 1.5s and must be available to assistive tech.

## Release acceptance

Password visible without a click; Copy password is the main CTA; options
visible; keyboard can copy and regenerate; footer contract.

# UX and interaction contract

**Status:** normative for Phase 1

## Shared chrome

Use `SiteHeader` + `main.page-shell` + `SiteFooter` from `tool-compression`. Container `max-width: 113.75rem`. Visible title is the header product name. The first viewport is the tool, not a marketing or SEO block. See `docs/SHARED-SUITE.md`.


## Objective

**Open page → copy a strong password.** Advanced stays out of the way.

## First viewport

```text
Compact header
H1 + one-line promise
Generated password (mono, selectable)
Copy (primary)
Generate another (secondary)
Collapsed Advanced
```

Focus the Copy button after first generation, not a hidden settings panel.
Do not require a click before the first password exists.

## Advanced (closed)

- Length
- A–Z / a–z / 0–9 / symbols
- Exclude ambiguous
- Passphrase mode

Changing an option regenerates immediately. Invalid combo (no classes
selected) shows an inline error and keeps the last valid password.

## States

`ready → copied | regenerated | invalid-options`

Copied feedback lasts about 1.5s and must be available to assistive tech.

## Release acceptance

Password visible without a click; Copy is the main CTA; Advanced closed;
keyboard can copy and regenerate; footer contract.

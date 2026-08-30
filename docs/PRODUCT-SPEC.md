# Product specification

**Working name:** Password Generator
**Repo name:** `tool-password-generator`
**Domain:** `https://password.alexjungean.com`

Generate a strong password or passphrase in the browser and copy it.

## User promise

> Generate a strong password. Copy it. Leave.

## Workflow

1. Land on `/`. After hydrate, a password is already there.
2. Copy. Or generate another.
3. Change length, classes, count, passphrase words, or a preset (bank, PIN,
   Wi-Fi, alphanumeric) if the default is not what they need. Custom excluded
   characters sit on top of the ambiguous toggle.
4. Optionally check known breaches. Only a five-character SHA-1 prefix leaves
   the device. If a secret is found, Generate another is the next action.

## Default policy

| Rule | Value |
|---|---|
| Length | 20 |
| Classes | upper, lower, digits, symbols |
| Ambiguous | excluded (`0O1lI`) |
| RNG | `crypto.getRandomValues` |
| Class coverage | at least one of each enabled class |

## Passphrase mode

Optional. Default five words from a local EFF-short wordlist, hyphen-separated,
CSPRNG indexes. Word count is 4–12. Five words from this list are only about
52 bits (Fair). The UI warns until the phrase reaches Strong (eight words).

## Optional breach check

Opt-in Have I Been Pwned range API. The browser hashes locally and sends only
the first five hexadecimal characters, with padding. The password and the full
hash never leave the device.

## Legal

`/privacy`, `/terms`, `/cookies`, `/legal`. English is operative. Romanian
blocks are summaries, not article-by-article translations.

## Out of scope

Vaults, sync, accounts, server-side generation, remote strength APIs.

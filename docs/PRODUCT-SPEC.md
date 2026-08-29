# Product specification

**Working name:** Password Generator
**Repo name:** `tool-password-generator`
**Domain:** `https://password.alexjungean.com`

Generate a strong password or passphrase in the browser and copy it.

## User promise

> Generate a strong password. Copy it. Leave.

## Workflow

1. Land on `/`. A password is already there.
2. Copy. Or generate another.
3. Change length or character classes if the default is not what they need.

## Default policy

| Rule | Value |
|---|---|
| Length | 20 |
| Classes | upper, lower, digits, symbols |
| Ambiguous | excluded (`0O1lI`) |
| RNG | `crypto.getRandomValues` |
| Class coverage | at least one of each enabled class |

## Passphrase mode

Optional. Five words from a local wordlist, hyphen-separated, still from
CSPRNG indexes. Not the default.

## Out of scope

Vaults, sync, accounts, server-side generation, breach lookup in MVP.

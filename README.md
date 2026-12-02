# Password Generator

Generate strong passwords and passphrases in the browser. The password is created on your device and is never
sent to a server.

**Live:** <https://password.alexjungean.com>

## What it does

- Shows a ready password as soon as the page loads, with **Copy password** as the main action.
- Defaults to 20 characters with upper case, lower case, digits, and symbols, leaving out look-alike
  characters (`0O1lI`).
- Lets you set the length (6–128), the character classes, whether to exclude ambiguous characters, and how
  many passwords to generate (1–10).
- Has a passphrase mode with 4–12 words from a local wordlist.
- Offers an optional breach check against Have I Been Pwned.

## How it works

```text
browser
-> generate(policy) using crypto.getRandomValues
-> render one or more passwords
-> copy through the Clipboard API
-> optional HIBP range request with a SHA-1 prefix only
```

- Randomness comes from `crypto.getRandomValues` only, never `Math.random`, with rejection sampling and a
  guarantee that every selected character class is represented.
- The breach check uses k-anonymity: the password is hashed with SHA-1 in the browser and only the first five
  hex characters of the hash go to `api.pwnedpasswords.com`. The password and the full hash never leave the
  device.
- The static HTML ships a placeholder, so no generated secret is ever part of the published files.
- There is no server route that receives or stores a password, and no vault, sync, or account.

```text
src/lib/password/
  policy.ts      defaults and validation
  generate.ts    CSPRNG + rejection sampling + class coverage
  passphrase.ts  wordlist index
  strength.ts    entropy estimate in bits
  hibp.ts        k-anonymity range check
```

## Stack

Next.js App Router, TypeScript, and Tailwind CSS, exported statically and hosted on Netlify. Tests use Vitest
for units and components and Playwright for end-to-end checks. CI runs lint, type checks, tests, the build,
and the end-to-end suite on every push.

## Run locally

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Documentation

| Doc | What it covers |
|---|---|
| [Product spec](docs/PRODUCT-SPEC.md) | Scope and defaults |
| [Architecture](docs/ARCHITECTURE.md) | Generator modules and data flow |
| [Security and privacy](docs/SECURITY-AND-PRIVACY.md) | What may and may not leave the browser |
| [UX and interaction](docs/UX-AND-INTERACTION.md) | First-screen flow and states |
| [Testing](docs/TESTING-AND-QUALITY.md) | Test suite and release checks |

## Related tools

Part of a set of free browser tools listed at [alexjungean.com/tools](https://alexjungean.com/tools):

- [QR Generator](https://qr.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-qr-generator))
- [File Compression](https://compress.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-compression))
- [File Conversion](https://convert.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-conversion))
- [Internet Speed Test](https://speed.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-internet-speed))

## License

Proprietary. The source is public so it can be read and reviewed; copying, modifying, or reusing it needs
written permission. See [LICENSE](LICENSE).

Built by [Alexandru Jungean](https://alexjungean.com).

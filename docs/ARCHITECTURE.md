# Architecture

```text
Browser `/` (client)
  -> generate(policy) using crypto.getRandomValues
  -> render one or more passwords
  -> Copy via clipboard API
  -> optional HIBP range request with a SHA-1 prefix only
```

No server involvement in generation. The Next.js app is a static/SSR shell
around a client generator module.

```text
src/lib/password/
  policy.ts      defaults and validation
  generate.ts    CSPRNG + rejection sampling + class coverage
  passphrase.ts  wordlist index
  strength.ts    bits from class-coverage draws, then fill
  hibp.ts        k-anonymity range check
```

Do not put the current password in the URL, `document.title` after copy,
analytics events, or error reports. The HIBP call must never include the
secret or the full hash.

# Architecture

```text
Browser `/` (client)
  -> generate(policy) using crypto.getRandomValues
  -> render password
  -> Copy via clipboard API
```

No server involvement in generation. The Next.js app is a static/SSR shell
around a client generator module.

```text
src/lib/password/
  policy.ts      defaults and validation
  generate.ts    CSPRNG + rejection sampling + class coverage
  passphrase.ts  wordlist index
  strength.ts    bits estimate from policy
```

Do not put the current password in the URL, `document.title` after copy,
analytics events, or error reports.

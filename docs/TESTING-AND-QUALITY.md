# Testing and quality

Cover:

- Default policy produces length 20 and all four classes
- Ambiguous characters absent when the toggle is on
- At least one of each enabled class
- `Math.random` is never used in the generator module
- Rejection sampling does not hang on a tiny charset
- Passphrase: exact word count and local wordlist only
- Strength hint matches the policy
- First-page Copy and Generate another
- Multiple passwords (1–10) keep the first secret when count increases
- HIBP check sends only a five-character SHA-1 prefix
- Footer contract

Do not print generated secrets in test output. Use policy assertions and
shape checks (length, charset membership).

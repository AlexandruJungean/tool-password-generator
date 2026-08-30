# Testing and quality

Cover:

- Default policy produces length 20 and all four classes
- Ambiguous characters absent when the toggle is on
- At least one of each enabled class
- `Math.random` is never called at runtime in the generator
- Rejection sampling does not hang on a tiny charset
- Passphrase: exact word count, local wordlist only, no hyphenated words
- Ambiguous characters can appear when the exclude toggle is off
- Strength hint matches the policy; passphrase warns until Strong
- First-page Copy and Generate another
- Multiple passwords (1–10) keep the first secret when count increases
- Extra-row Copy, clipboard-blocked alert
- HIBP check sends only a five-character SHA-1 prefix
- HIBP found / error / in-flight regenerate does not attach a stale result
- Footer contract
- Local `test:e2e` rebuilds `out/` so it does not serve a stale artifact

Do not print generated secrets in test output. Use policy assertions and
shape checks (length, charset membership).

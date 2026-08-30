# Testing and quality

Cover:

- Default policy produces length 20 and all four classes
- Ambiguous characters absent when the toggle is on
- At least one of each enabled class
- `Math.random` is never called at runtime in the generator
- Rejection sampling does not hang on a tiny charset
- Passphrase: exact word count, local wordlist only, no hyphenated words
- Ambiguous characters can appear when the exclude toggle is off
- Strength hint counts class-coverage draws, then fill; passphrase warns until Strong
- Policy module: empty-alphabet, length-too-short (password length and passphrase words)
- Playwright config stays in this repo and $HOME; CI runs `npm run smoke` after e2e
- First-page Copy and Generate another
- Multiple passwords (1–10) keep the first secret when count increases
- Extra-row Copy only; primary Hide and Generate another cover extras
- Extra-row HIBP found/error uses the error color and a live region
- Smoke: homepage `generated-secret` is a placeholder; sitemap paths
  follow BASE_URL host; HTTPS responses include HSTS
- HIBP check sends only a five-character SHA-1 prefix
- HIBP found / error / in-flight regenerate does not attach a stale result
- Footer contract; 404 has Go to generator
- Slider values are a typed number field next to the bar
- Presets, custom excludes, HIBP one-liner, found → Generate another
- Tool chrome switches to Romanian without writing storage
- Local `test:e2e` rebuilds `out/` so it does not serve a stale artifact

Do not print generated secrets in test output. Use policy assertions and
shape checks (length, charset membership).

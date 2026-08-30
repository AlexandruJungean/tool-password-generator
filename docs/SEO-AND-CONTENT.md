# Content and listing

This is a personal utility first, then a row on
[alexjungean.com/tools](https://alexjungean.com/tools). It is not an SEO
microsite.

## Homepage

`/` is the tool. Visible title lives in `SiteHeader`. Use `h1.sr-only` for
the product name. No hero, FAQ, keyword blocks, or pair-landing routes.

Honest metadata in `layout.tsx` is enough (title, description, canonical,
theme-color, 1200×630 Open Graph / Twitter image). Do not invent usage
counts or “best online …” claims. Sitemap `lastmod` is the legal
effective date, not the build clock.

## Suite index

Production is live. The suite row is in
[alexandru-jungean-website#4](https://github.com/AlexandruJungean/alexandru-jungean-website/pull/4)
(`tools.html`, `llms.txt`, `llms-full.txt`), after One Time Secret.
Merge that PR to publish it on `https://alexjungean.com/tools`. Snippet:

```html
<a href="https://password.alexjungean.com" target="_blank" rel="noopener noreferrer" class="tools-row">
  <div class="tools-row-copy">
    <div class="tools-row-name">Password Generator</div>
    <p class="tools-row-desc">Generate a strong password in this browser and copy it. Nothing is uploaded.</p>
  </div>
  <span class="tools-row-action">Open</span>
</a>
```

Legal prose stays on `/privacy`, `/terms`, `/cookies`, `/legal`.

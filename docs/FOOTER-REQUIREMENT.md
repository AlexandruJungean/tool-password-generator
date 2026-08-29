# Footer requirement

Every public page must render this visible attribution:

> Developed by [Alexandru Jungean](https://alexjungean.com)

The rendered text is exactly `Developed by Alexandru Jungean`.
The name is spelled and capitalized exactly **Alexandru Jungean**.

## Required React markup

Adapt only color utility names to the local theme:

```tsx
<p className="text-xs text-slate-400">
  Developed by{' '}
  <a
    href="https://alexjungean.com"
    target="_blank"
    rel="noopener noreferrer"
    className="transition-colors hover:text-white"
  >
    Alexandru Jungean
  </a>
</p>
```

## Rules

- Put it in the shared root-layout footer so it appears on every public page.
- Keep it visible on mobile and on the homepage tool surface.
- The anchor must open `https://alexjungean.com` in a new tab.
- Keep `rel="noopener noreferrer"`.
- Do not add `nofollow` or replace the link with plain text.

## Required test

Assert the footer contains the exact text, exact destination, `_blank`, and
`noopener noreferrer`.

import { describe, expect, it } from "vitest";
import {
  cspAllowsHibp,
  generatedSecretIsPlaceholder,
  hstsHasMaxAge,
  sitemapListsPath,
} from "@/lib/smoke-checks";

describe("production smoke checks", () => {
  it("treats a nbsp placeholder as an empty generated secret", () => {
    expect(
      generatedSecretIsPlaceholder(
        `<p data-testid="generated-secret" class="x">\u00a0</p>`,
      ),
    ).toBe(true);
    expect(
      generatedSecretIsPlaceholder(`<p data-testid="generated-secret">&nbsp;</p>`),
    ).toBe(true);
    expect(
      generatedSecretIsPlaceholder(
        `<p data-testid="generated-secret">AbcdEfghIjklMnopQrst</p>`,
      ),
    ).toBe(false);
    expect(generatedSecretIsPlaceholder("<p>no test id</p>")).toBe(false);
  });

  it("matches sitemap paths on any host", () => {
    const draft = `<?xml version="1.0"?>
      <urlset>
        <url><loc>https://example.netlify.app/</loc></url>
        <url><loc>https://example.netlify.app/privacy</loc></url>
        <url><loc>https://example.netlify.app/terms</loc></url>
        <url><loc>https://example.netlify.app/cookies</loc></url>
        <url><loc>https://example.netlify.app/legal</loc></url>
      </urlset>`;
    expect(sitemapListsPath(draft, "/")).toBe(true);
    expect(sitemapListsPath(draft, "/privacy")).toBe(true);
    expect(sitemapListsPath(draft, "/missing")).toBe(false);
  });

  it("requires self, HIBP connect-src, and HSTS max-age", () => {
    const csp =
      "default-src 'self'; script-src 'self'; connect-src 'self' https://api.pwnedpasswords.com";
    expect(cspAllowsHibp(csp)).toBe(true);
    expect(cspAllowsHibp("default-src 'self'; script-src 'self'; connect-src 'self'")).toBe(false);
    expect(hstsHasMaxAge("max-age=31536000")).toBe(true);
    expect(hstsHasMaxAge(null)).toBe(false);
  });
});

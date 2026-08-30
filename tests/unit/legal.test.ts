import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { FOOTER_LEGAL_LINKS, INDEXABLE_PATHS, LEGAL, LEGAL_DOCUMENTS, SITEMAP_LASTMOD } from "@/lib/legal";

describe("legal constants", () => {
  it("identifies the operator and contact without inventing a company", () => {
    expect(LEGAL.operatorLegalName).toBe("Jungean-Herman Marius-Alexandru");
    expect(LEGAL.operatorPublicName).toBe("Alexandru Jungean");
    expect(LEGAL.operatorCountry).toBe("Romania");
    expect(LEGAL.contactEmail).toBe("alex.jungean@gmail.com");
    expect(LEGAL.serviceUrl).toBe("https://password.alexjungean.com");
  });

  it("lists every public legal document on the sitemap path list", () => {
    const documentPaths = LEGAL_DOCUMENTS.map((document) => document.path);
    expect(INDEXABLE_PATHS).toEqual(["/", ...documentPaths]);
  });

  it("keeps the footer on the four primary English legal links", () => {
    expect(LEGAL.toolsIndexUrl).toBe("https://alexjungean.com/tools");
    expect(FOOTER_LEGAL_LINKS.map((item) => item.href)).toEqual([
      "/privacy",
      "/terms",
      "/cookies",
      "/legal",
    ]);
    expect(FOOTER_LEGAL_LINKS.map((item) => item.label)).toEqual([
      "Privacy",
      "Terms",
      "Cookies",
      "Legal notice",
    ]);
  });

  it("keeps sitemap lastmod on the legal effective date, not the build clock", () => {
    expect(SITEMAP_LASTMOD.toISOString().startsWith("2026-08-30")).toBe(true);
    const entries = sitemap();
    expect(entries.map((entry) => entry.url)).toEqual([
      "https://password.alexjungean.com",
      "https://password.alexjungean.com/privacy",
      "https://password.alexjungean.com/terms",
      "https://password.alexjungean.com/cookies",
      "https://password.alexjungean.com/legal",
    ]);
    for (const entry of entries) {
      expect(entry.lastModified).toEqual(SITEMAP_LASTMOD);
    }
  });

  it("does not call the CSP same-origin when HIBP is allowed", () => {
    const source = readFileSync("src/app/privacy/page.tsx", "utf8");
    expect(source).not.toMatch(/same-origin Content Security Policy/);
    expect(source).toMatch(/api\.pwnedpasswords\.com/);
  });

  it("does not claim the Romanian legal text is a complete translation", () => {
    const source = readFileSync("src/components/legal/LegalDocument.tsx", "utf8");
    expect(source).not.toMatch(/traducerea completă/);
    expect(source).toMatch(/versiune rezumată în limba română/);
  });
});

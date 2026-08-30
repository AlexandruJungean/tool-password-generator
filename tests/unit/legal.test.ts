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
    expect(LEGAL.defaultHostUrl).toBe("https://password-alexjungean.netlify.app");
    expect(LEGAL.version).toBe("1.2");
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
    expect(source).toMatch(/LEGAL\.hibpRangeHost/);
    expect(LEGAL.hibpRangeHost).toBe("api.pwnedpasswords.com");
  });

  it("treats Have I Been Pwned as an independent controller, not Art. 6(1)(b) of this operator", () => {
    const source = readFileSync("src/app/privacy/page.tsx", "utf8");
    expect(source).toMatch(/independent controller/);
    expect(source).not.toMatch(/Art\. 6\(1\)\(b\) — you asked for the check/);
    expect(source).toMatch(/Search Console for the password subdomain"/);
    expect(source).not.toMatch(/if configured/);
    expect(source).toMatch(/LEGAL\.defaultHostUrl/);
    expect(source).toMatch(/within one month/);
    expect(source).toMatch(/id="en-children"/);
    expect(source).toMatch(/id="en-changes"/);
    expect(source).toMatch(/id="ro-categories"/);
    expect(source).toMatch(/id="ro-bases"/);
    expect(source).toMatch(/id="ro-recipients"/);
    expect(source).toMatch(/LEGAL\.anspdcpName/);
    expect(LEGAL.anspdcpName).toMatch(/ANSPDCP/);
  });

  it("covers recovery, clipboard, HIBP as a third party, and consumer liability exceptions", () => {
    const source = readFileSync("src/app/terms/page.tsx", "utf8");
    expect(source).toMatch(/cannot\s+recover/);
    expect(source).toMatch(/clipboard/);
    expect(source).toMatch(/independent service/);
    expect(source).toMatch(/intent \(dol\)/);
    expect(source).toMatch(/LEGAL\.effLicenseUrl/);
    expect(source).toMatch(/LEGAL\.effWordlistUrl/);
  });

  it("explains the host cookie caveat and browser controls", () => {
    const source = readFileSync("src/app/cookies/page.tsx", "utf8");
    expect(source).toMatch(/cannot promise that every component of a global/);
    expect(source).toMatch(/browser settings/);
    expect(source).toMatch(/id="ro-host"/);
    expect(source).toMatch(/id="ro-control"/);
  });

  it("attributes the EFF wordlist with licence links", () => {
    const source = readFileSync("src/app/legal/page.tsx", "utf8");
    expect(source).toMatch(/LEGAL\.effWordlistUrl/);
    expect(source).toMatch(/LEGAL\.effLicenseUrl/);
    expect(source).toMatch(/LEGAL\.effCopyrightUrl/);
    expect(LEGAL.effAttribution).toBe("Electronic Frontier Foundation");
  });

  it("does not claim the Romanian legal text is a complete translation", () => {
    const source = readFileSync("src/components/legal/LegalDocument.tsx", "utf8");
    expect(source).not.toMatch(/traducerea completă/);
    expect(source).toMatch(/versiune rezumată în limba română/);
  });
});

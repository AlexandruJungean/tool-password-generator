import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FOOTER_LEGAL_LINKS, INDEXABLE_PATHS, LEGAL, LEGAL_DOCUMENTS } from "@/lib/legal";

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

  it("does not claim the Romanian legal text is a complete translation", () => {
    const source = readFileSync("src/components/legal/LegalDocument.tsx", "utf8");
    expect(source).not.toMatch(/traducerea completă/);
    expect(source).toMatch(/versiune rezumată în limba română/);
  });
});

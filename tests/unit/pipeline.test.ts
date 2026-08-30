import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("local pipeline files", () => {
  it("does not hardcode other WSL project trees in Playwright config", () => {
    const source = readFileSync("playwright.config.ts", "utf8");
    expect(source).not.toMatch(/tool-compression/);
    expect(source).not.toMatch(/tool-conversion/);
    expect(source).not.toMatch(/\/home\/alex\//);
  });

  it("runs production smoke after e2e in CI", () => {
    const source = readFileSync(".github/workflows/ci.yml", "utf8");
    expect(source).toMatch(/npm run smoke/);
    expect(source).toMatch(/BASE_URL: https:\/\/password\.alexjungean\.com/);
  });
});

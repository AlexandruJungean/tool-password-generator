import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SECURITY_HEADER_VALUES } from "@/lib/security-headers";

describe("artifact security headers", () => {
  it("keeps public/_headers aligned with the typed header contract", () => {
    const source = readFileSync("public/_headers", "utf8");
    for (const [name, value] of Object.entries(SECURITY_HEADER_VALUES)) {
      expect(source).toContain(`${name}: ${value}`);
    }
    expect(source).not.toMatch(/no-store/i);
    expect(source).not.toMatch(/google-analytics|hotjar|sentry|segment/i);
  });

  it("does not give Netlify a rebuild command", () => {
    const source = readFileSync("netlify.toml", "utf8");
    expect(source).toMatch(/publish = "out"/);
    expect(source).toMatch(/ignore = "exit 0"/);
    expect(source).toMatch(/NODE_VERSION = "22"/);
    expect(source).not.toMatch(/^\s*command\s*=/m);
  });
});

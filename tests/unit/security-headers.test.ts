import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  HIBP_CONNECT_SRC,
  HSTS_VALUE,
  SECURITY_HEADER_VALUES,
  collectInlineScriptHashes,
  contentSecurityPolicy,
  sha256CspHash,
} from "@/lib/security-headers";

describe("artifact security headers", () => {
  it("keeps public/_headers aligned with the typed header contract", () => {
    const source = readFileSync("public/_headers", "utf8");
    for (const [name, value] of Object.entries(SECURITY_HEADER_VALUES)) {
      expect(source).toContain(`${name}: ${value}`);
    }
    expect(source).not.toMatch(/no-store/i);
    expect(source).not.toMatch(/google-analytics|hotjar|sentry|segment/i);
    expect(SECURITY_HEADER_VALUES["Strict-Transport-Security"]).toBe(HSTS_VALUE);
    expect(SECURITY_HEADER_VALUES["Content-Security-Policy"]).toContain(HIBP_CONNECT_SRC);
    expect(SECURITY_HEADER_VALUES["Content-Security-Policy"]).not.toMatch(
      /script-src [^;]*'unsafe-inline'/,
    );
  });

  it("hashes inline scripts so the artifact can drop script-src unsafe-inline", () => {
    const html = `<script src="/app.js"></script><script>self.__next_f.push([0])</script>`;
    const hash = sha256CspHash("self.__next_f.push([0])");
    expect(collectInlineScriptHashes(html)).toEqual([hash]);
    expect(contentSecurityPolicy([hash])).toContain(`script-src 'self' ${hash}`);
    expect(contentSecurityPolicy([hash])).not.toMatch(/script-src [^;]*'unsafe-inline'/);
  });

  it("does not give Netlify a rebuild command or a second CSP", () => {
    const source = readFileSync("netlify.toml", "utf8");
    expect(source).toMatch(/publish = "out"/);
    expect(source).toMatch(/ignore = "exit 0"/);
    expect(source).toMatch(/NODE_VERSION = "22"/);
    expect(source).toMatch(/Strict-Transport-Security = "max-age=31536000"/);
    expect(source).not.toMatch(/Content-Security-Policy\s*=/);
    expect(source).not.toMatch(/^\s*command\s*=/m);
  });
});

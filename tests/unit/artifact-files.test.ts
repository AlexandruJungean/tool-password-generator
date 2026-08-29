import path from "node:path";
import { describe, expect, it } from "vitest";
import { headersFor, parseNetlifyHeaders, resolveArtifactPath } from "@/lib/artifact-files";

const ROOT = process.cwd();

describe("artifact file resolution", () => {
  it("resolves files inside the artifact root and rejects traversal", () => {
    expect(resolveArtifactPath("/package.json", ROOT)).toBe(path.join(ROOT, "package.json"));
    expect(resolveArtifactPath("foo/../../package.json", ROOT)).toBeNull();
    expect(resolveArtifactPath("/missing-file-xyz", ROOT)).toBeNull();
  });

  it("applies later matching header rules over earlier ones", () => {
    const rules = parseNetlifyHeaders(`/*
  Cache-Control: public, max-age=0, must-revalidate
  X-Frame-Options: DENY

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
`);
    expect(headersFor("/", rules)["Cache-Control"]).toBe("public, max-age=0, must-revalidate");
    expect(headersFor("/_next/static/chunk.js", rules)["Cache-Control"]).toBe(
      "public, max-age=31536000, immutable",
    );
    expect(headersFor("/", rules)["X-Frame-Options"]).toBe("DENY");
  });
});

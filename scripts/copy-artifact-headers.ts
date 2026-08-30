import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  collectInlineScriptHashes,
  contentSecurityPolicy,
  HTML_CACHE_CONTROL,
  IMMUTABLE_CACHE_CONTROL,
  SECURITY_HEADER_VALUES,
} from "../src/lib/security-headers.ts";

const artifact = path.resolve(process.cwd(), process.env.ARTIFACT_DIR ?? "out");

if (!existsSync(artifact)) {
  console.error(`Artifact directory missing: ${artifact}.`);
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next" || entry.name === "node_modules") {
        continue;
      }
      found.push(...htmlFiles(full));
      continue;
    }
    if (entry.name.endsWith(".html")) {
      found.push(full);
    }
  }
  return found;
}

const hashes = [
  ...new Set(htmlFiles(artifact).flatMap((file) => collectInlineScriptHashes(readFileSync(file, "utf8")))),
].sort();

if (hashes.length === 0) {
  console.error("No inline scripts found to hash. Next flight payloads should be present.");
  process.exit(1);
}

const lines = [
  "/*",
  ...Object.entries({
    ...SECURITY_HEADER_VALUES,
    "Content-Security-Policy": contentSecurityPolicy(hashes),
  }).map(([name, value]) => `  ${name}: ${value}`),
  `  Cache-Control: ${HTML_CACHE_CONTROL}`,
  "",
  "/_next/static/*",
  `  Cache-Control: ${IMMUTABLE_CACHE_CONTROL}`,
  "",
  "/opengraph-image",
  "  Content-Type: image/png",
  "",
  "/twitter-image",
  "  Content-Type: image/png",
  "",
];

mkdirSync(artifact, { recursive: true });
writeFileSync(path.join(artifact, "_headers"), `${lines.join("\n")}\n`);

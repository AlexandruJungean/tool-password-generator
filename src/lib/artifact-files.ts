import { existsSync, statSync } from "node:fs";
import path from "node:path";

export type HeaderRule = {
  pattern: string;
  headers: Record<string, string>;
};

export function parseNetlifyHeaders(source: string): HeaderRule[] {
  const rules: HeaderRule[] = [];
  let current: HeaderRule | null = null;
  for (const raw of source.split(/\r?\n/)) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) {
      continue;
    }
    if (!raw.startsWith(" ") && !raw.startsWith("\t")) {
      current = { pattern: raw.trim(), headers: {} };
      rules.push(current);
      continue;
    }
    const match = raw.trim().match(/^([^:]+):\s*(.*)$/);
    if (current && match?.[1]) {
      current.headers[match[1]] = match[2] ?? "";
    }
  }
  return rules;
}

export function patternMatches(pattern: string, urlPath: string): boolean {
  if (pattern === "/*") {
    return true;
  }
  if (pattern.endsWith("*")) {
    return urlPath.startsWith(pattern.slice(0, -1));
  }
  return urlPath === pattern;
}

export function headersFor(urlPath: string, rules: HeaderRule[]): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const rule of rules) {
    if (patternMatches(rule.pattern, urlPath)) {
      Object.assign(headers, rule.headers);
    }
  }
  return headers;
}

function existingFile(candidate: string): string | null {
  return existsSync(candidate) && statSync(candidate).isFile() ? candidate : null;
}

export function resolveArtifactPath(urlPath: string, artifactRoot: string): string | null {
  const decoded = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  const relative = path.normalize(decoded).replace(/^[/\\]+/, "");
  const resolved = path.resolve(artifactRoot, relative);
  const rootWithSep = artifactRoot.endsWith(path.sep) ? artifactRoot : `${artifactRoot}${path.sep}`;
  if (resolved !== artifactRoot && !resolved.startsWith(rootWithSep)) {
    return null;
  }
  return (
    existingFile(resolved) ??
    existingFile(`${resolved}.html`) ??
    existingFile(path.join(resolved, "index.html"))
  );
}

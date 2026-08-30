import { createHash } from "node:crypto";

export const HSTS_VALUE = "max-age=31536000";
export const HIBP_CONNECT_SRC = "https://api.pwnedpasswords.com";

/** SHA-256 CSP hash source expression for an inline script body. */
export function sha256CspHash(source: string): string {
  return `'sha256-${createHash("sha256").update(source, "utf8").digest("base64")}'`;
}

/** Unique, sorted hashes for classic inline `<script>` bodies (no `src`). */
export function collectInlineScriptHashes(html: string): string[] {
  const hashes = new Set<string>();
  const script = /<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(script)) {
    const body = match[1];
    if (body) {
      hashes.add(sha256CspHash(body));
    }
  }
  return [...hashes].sort();
}

export function contentSecurityPolicy(scriptHashes: readonly string[] = []): string {
  const scriptSrc = ["'self'", ...scriptHashes].join(" ");
  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "worker-src 'self' blob:",
    `connect-src 'self' ${HIBP_CONNECT_SRC}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

/** Headers that travel with the static artifact (`public/_headers`). */
export const SECURITY_HEADER_VALUES = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy": contentSecurityPolicy(),
  "Strict-Transport-Security": HSTS_VALUE,
} as const;

export const HTML_CACHE_CONTROL = "public, max-age=0, must-revalidate";
export const IMMUTABLE_CACHE_CONTROL = "public, max-age=31536000, immutable";

export function fallbackSecurityHeaders(urlPath: string): Record<string, string> {
  return {
    ...SECURITY_HEADER_VALUES,
    "Cache-Control": urlPath.startsWith("/_next/static/")
      ? IMMUTABLE_CACHE_CONTROL
      : HTML_CACHE_CONTROL,
  };
}

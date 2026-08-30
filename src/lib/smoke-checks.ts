/** Pure checks used by production-smoke. Keep this free of process.exit. */

export function sitemapLocs(body: string): string[] {
  return [...body.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1]?.trim() ?? "");
}

export function sitemapListsPath(body: string, route: string): boolean {
  return sitemapLocs(body).some((loc) => {
    try {
      const url = new URL(loc);
      return route === "/" ? url.pathname === "/" : url.pathname === route;
    } catch {
      return false;
    }
  });
}

export function generatedSecretInnerHtml(body: string): string | null {
  const match = body.match(/data-testid="generated-secret"[^>]*>([\s\S]*?)<\/p>/i);
  return match?.[1] ?? null;
}

export function generatedSecretIsPlaceholder(body: string): boolean {
  const inner = generatedSecretInnerHtml(body);
  if (inner === null) {
    return false;
  }
  const text = inner
    .replace(/&nbsp;/gi, "")
    .replace(/&#160;/g, "")
    .replace(/&#x0*a0;/gi, "")
    .replace(/\u00a0/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
  return text.length === 0;
}

export function cspAllowsHibp(csp: string): boolean {
  return (
    csp.includes("default-src 'self'") &&
    /connect-src [^;]*'self'/.test(csp) &&
    csp.includes("https://api.pwnedpasswords.com") &&
    /script-src [^;]*'self'/.test(csp)
  );
}

export function hstsHasMaxAge(value: string | null): boolean {
  return /max-age=\d+/.test(value ?? "");
}

/**
 * HTTP-only availability checks. Loads no script and does not read a generated secret.
 */
import {
  cspAllowsHibp,
  generatedSecretIsPlaceholder,
  hstsHasMaxAge,
  sitemapListsPath,
} from "../src/lib/smoke-checks.ts";

const BASE = (process.env.BASE_URL ?? "https://password.alexjungean.com").replace(/\/$/, "");
const HTTPS = BASE.startsWith("https://");

const ROUTES = ["/", "/privacy", "/terms", "/cookies", "/legal"];

const REQUIRED_HEADERS = [
  "x-content-type-options",
  "referrer-policy",
  "x-frame-options",
  "permissions-policy",
  "content-security-policy",
];

if (HTTPS) {
  REQUIRED_HEADERS.push("strict-transport-security");
}

async function get(pathname: string) {
  const response = await fetch(`${BASE}${pathname}`, {
    redirect: "manual",
    headers: { Accept: "text/html,application/xml,text/plain,*/*" },
  });
  const body = await response.text();
  return { response, body };
}

function fail(message: string) {
  console.error(`SMOKE FAIL: ${message}`);
  process.exitCode = 1;
}

for (const path of ROUTES) {
  const { response, body } = await get(path);
  if (response.status !== 200) {
    fail(`${path} returned ${response.status}`);
    continue;
  }
  for (const header of REQUIRED_HEADERS) {
    if (!response.headers.get(header)) {
      fail(`${path} missing ${header}`);
    }
  }
  const csp = response.headers.get("content-security-policy") ?? "";
  if (!cspAllowsHibp(csp)) {
    fail(`${path} CSP must allow this origin and api.pwnedpasswords.com`);
  }
  if (/google-analytics|hotjar|sentry|segment/i.test(csp)) {
    fail(`${path} CSP mentions a third-party collector`);
  }
  if (HTTPS && !hstsHasMaxAge(response.headers.get("strict-transport-security"))) {
    fail(`${path} HSTS missing max-age`);
  }
  if (!body.includes("Developed by") || !body.includes("Alexandru Jungean")) {
    fail(`${path} missing footer text`);
  }
  if (!body.includes("https://alexjungean.com")) {
    fail(`${path} missing footer URL`);
  }
  if (/noindex/i.test(body)) {
    fail(`${path} is noindex`);
  }
  if (path === "/" && !body.includes('data-testid="generated-secret"')) {
    fail("/ missing generator");
  }
  if (path === "/" && !generatedSecretIsPlaceholder(body)) {
    fail("/ HTML contains a generated secret");
  }
  if (path === "/" && !body.includes("Password Generator - Tool - by Alexandru Jungean")) {
    fail("/ missing suite title");
  }
}

const missing = await get("/missing-page");
if (missing.response.status !== 404) {
  fail(`/missing-page returned ${missing.response.status}, expected 404`);
}

const sitemap = await get("/sitemap.xml");
if (sitemap.response.status !== 200) {
  fail(`/sitemap.xml returned ${sitemap.response.status}`);
} else {
  for (const path of ROUTES) {
    if (!sitemapListsPath(sitemap.body, path)) {
      fail(`sitemap missing ${path}`);
    }
  }
}

const robots = await get("/robots.txt");
if (robots.response.status !== 200 || !robots.body.includes("sitemap.xml") || !/Allow:\s*\//.test(robots.body)) {
  fail("robots.txt missing Allow or sitemap");
}

for (const path of ["/favicon.ico", "/favicon.png", "/apple-touch-icon.png", "/logo.webp"]) {
  const asset = await get(path);
  if (asset.response.status !== 200) {
    fail(`${path} returned ${asset.response.status}`);
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}
console.log(`SMOKE PASS against ${BASE}`);

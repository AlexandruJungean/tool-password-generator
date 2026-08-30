import { createReadStream, existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { headersFor, parseNetlifyHeaders, resolveArtifactPath } from "../src/lib/artifact-files.ts";
import { fallbackSecurityHeaders } from "../src/lib/security-headers.ts";

const root = path.resolve(process.cwd(), process.env.ARTIFACT_DIR ?? "out");
const port = Number(process.env.PORT ?? process.env.E2E_PORT ?? 3018);
const host = process.env.HOST ?? "127.0.0.1";

const MIME = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".woff2", "font/woff2"],
  [".woff", "font/woff"],
  [".map", "application/json; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
]);

if (!existsSync(root)) {
  console.error(`Artifact directory missing: ${root}. Run npm run build first.`);
  process.exit(1);
}

const headersFile = [path.join(root, "_headers"), path.join(process.cwd(), "public/_headers")].find(
  (candidate) => existsSync(candidate),
);
const headerRules = headersFile ? parseNetlifyHeaders(readFileSync(headersFile, "utf8")) : [];

const server = createServer((request, response) => {
  const urlPath = new URL(request.url ?? "/", `http://${host}`).pathname;
  const found = resolveArtifactPath(urlPath, root);
  const file = found ?? resolveArtifactPath("/404.html", root);
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  const base = path.basename(file);
  const headers = {
    "Content-Type":
      MIME.get(path.extname(file)) ??
      (base === "opengraph-image" || base === "twitter-image" ? "image/png" : "application/octet-stream"),
    ...(headerRules.length > 0 ? headersFor(urlPath, headerRules) : fallbackSecurityHeaders(urlPath)),
  };
  response.writeHead(found ? 200 : 404, headers);
  createReadStream(file).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}`);
});

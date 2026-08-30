import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

const extraLibDirs = [
  process.env.PLAYWRIGHT_LD_LIBRARY_PATH,
  pathJoinIfExists(".playwright-sysroot/usr/lib/x86_64-linux-gnu"),
  pathJoinIfExists(".playwright-sysroot/root/usr/lib/x86_64-linux-gnu"),
  existingDir(path.join(os.homedir(), ".local/lib/playwright-sys")),
  existingDir(path.join(os.homedir(), ".local/lib/playwright-sys/extract/usr/lib/x86_64-linux-gnu")),
].filter((dir): dir is string => typeof dir === "string" && dir.length > 0);

if (extraLibDirs.length > 0) {
  process.env.LD_LIBRARY_PATH = [...extraLibDirs, process.env.LD_LIBRARY_PATH ?? ""]
    .filter(Boolean)
    .join(":");
}

function existingDir(absolute: string): string | undefined {
  return fs.existsSync(absolute) ? absolute : undefined;
}

function pathJoinIfExists(relative: string): string | undefined {
  return existingDir(path.join(process.cwd(), relative));
}

const port = Number(process.env.E2E_PORT ?? 3018);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: {
    command: process.env.CI
      ? `PORT=${port} node --experimental-strip-types scripts/serve-artifact.ts`
      : `npm run build && PORT=${port} node --experimental-strip-types scripts/serve-artifact.ts`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});

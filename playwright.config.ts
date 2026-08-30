import fs from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const extraLibDirs = [
  process.env.PLAYWRIGHT_LD_LIBRARY_PATH,
  pathJoinIfExists(".playwright-sysroot/usr/lib/x86_64-linux-gnu"),
  pathJoinIfExists(".playwright-sysroot/root/usr/lib/x86_64-linux-gnu"),
  "/home/alex/.local/lib/playwright-sys",
  "/home/alex/.local/lib/playwright-sys/extract/usr/lib/x86_64-linux-gnu",
  "/home/alex/projects/tool-compression/.playwright-sysroot/root/usr/lib/x86_64-linux-gnu",
  "/home/alex/projects/tool-conversion/.playwright-sysroot/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/root/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/lib/x86_64-linux-gnu",
].filter((dir): dir is string => typeof dir === "string" && fs.existsSync(dir));

if (extraLibDirs.length > 0) {
  process.env.LD_LIBRARY_PATH = [...extraLibDirs, process.env.LD_LIBRARY_PATH ?? ""]
    .filter(Boolean)
    .join(":");
}

function pathJoinIfExists(relative: string): string | undefined {
  const absolute = `${process.cwd()}/${relative}`;
  return fs.existsSync(absolute) ? absolute : undefined;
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

import { expect, test } from "@playwright/test";

async function sha1Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

test("first paint can copy and generate another", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Password Generator - Tool - by Alexandru Jungean");
  const og = page.locator('meta[property="og:image"]');
  await expect(og).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#222222");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("sizes", "180x180");
  const secret = page.getByTestId("generated-secret");
  await expect(secret).toHaveText(/\S{6,}/);
  const first = (await secret.innerText()).trim();
  expect(first.length).toBe(20);

  const length = page.getByRole("slider", { name: "Password length" });
  await expect(length).toHaveAttribute("min", "6");
  await expect(length).toHaveAttribute("max", "128");
  await expect(page.getByRole("checkbox", { name: "A–Z", exact: true })).toBeVisible();
  await expect(page.getByText("Advanced")).toHaveCount(0);
  await expect(page.getByRole("slider", { name: "How many" })).toHaveAttribute("min", "1");
  await expect(page.getByRole("slider", { name: "How many" })).toHaveAttribute("max", "10");
  await expect(page.getByRole("button", { name: "Copy password", exact: true })).toBeFocused();

  await page.route("https://api.pwnedpasswords.com/range/**", async (route) => {
    await route.fulfill({ status: 200, body: "AAAAA:0\n" });
  });
  await expect(page.getByTestId("hibp-note")).toHaveText(
    "Sends only a 5-character hash prefix, never the password.",
  );
  await page.getByRole("button", { name: "Check known breaches" }).click();
  await expect(page.getByTestId("breach-result-0")).toHaveText("Not found in known breaches.");

  await page.getByRole("button", { name: "Copy password", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();

  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(secret).toHaveText("•".repeat(20));
  await page.getByRole("button", { name: /^(Copy password|Copied)$/ }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(secret).toHaveText(first);

  await page.getByRole("button", { name: "Generate another" }).click();
  await expect(secret).not.toHaveText(first);
  const second = (await secret.innerText()).trim();
  expect(second.length).toBe(20);
});

test("passphrase warns, extras copy, and HIBP found or error stay honest", async ({ page }) => {
  await page.goto("/");
  const secret = page.getByTestId("generated-secret");
  await expect(secret).toHaveText(/\S{20}/);
  const first = (await secret.innerText()).trim();

  await page.getByRole("slider", { name: "How many" }).fill("2");
  await expect(page.getByTestId("generated-secret-1")).toHaveText(/\S{20}/);
  await expect(secret).toHaveText(first);
  const extra = (await page.getByTestId("generated-secret-1").innerText()).trim();
  await page.getByRole("button", { name: "Copy password 2" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Copy all/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Hide password 2/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(secret).toHaveText("•".repeat(20));
  await expect(page.getByTestId("generated-secret-1")).toHaveText("•".repeat(20));
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(secret).toHaveText(first);
  await expect(page.getByTestId("generated-secret-1")).toHaveText(extra);
  await page.getByRole("button", { name: "Generate another" }).click();
  await expect(secret).not.toHaveText(first);
  await expect(page.getByTestId("generated-secret-1")).not.toHaveText(extra);
  const current = (await secret.innerText()).trim();

  const hex = await sha1Hex(current);
  await page.unroute("https://api.pwnedpasswords.com/range/**");
  await page.route("https://api.pwnedpasswords.com/range/**", async (route) => {
    await route.fulfill({ status: 200, body: `${hex.slice(5)}:4\n` });
  });
  await page.getByRole("button", { name: "Check known breaches" }).click();
  await expect(page.getByTestId("breach-result-0")).toHaveText("Found in known breaches (4 times).");

  await page.unroute("https://api.pwnedpasswords.com/range/**");
  await page.route("https://api.pwnedpasswords.com/range/**", async (route) => {
    await route.fulfill({ status: 503, body: "" });
  });
  await page.getByRole("button", { name: "Check known breaches" }).click();
  await expect(page.getByTestId("breach-result-0")).toHaveText("Breach check failed. Try again.");

  await page.getByRole("checkbox", { name: "Passphrase mode" }).click();
  await expect(page.getByTestId("passphrase-warning")).toHaveText(/Weaker than the default password/);
  await expect(page.getByRole("slider", { name: "Word count" })).toHaveAttribute("min", "4");
  await expect(page.getByRole("slider", { name: "Word count" })).toHaveAttribute("max", "12");
  await expect(secret).toHaveText(/-/);
});

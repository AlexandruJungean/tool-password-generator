import { expect, test } from "@playwright/test";

test("first paint can copy and generate another", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Password Generator - Tool - by Alexandru Jungean");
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

import { expect, test } from "@playwright/test";

test("first paint can copy and generate another", async ({ page }) => {
  await page.goto("/");
  const secret = page.getByTestId("generated-secret");
  await expect(secret).toHaveText(/\S{12,}/);
  const first = (await secret.innerText()).trim();
  expect(first.length).toBe(20);

  await expect(page.getByTestId("advanced")).not.toHaveAttribute("open");
  await expect(page.getByRole("button", { name: "Copy" })).toBeFocused();

  await page.getByRole("button", { name: "Copy" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();

  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(secret).toHaveText("•".repeat(20));
  await page.getByRole("button", { name: /^(Copy|Copied)$/ }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(secret).toHaveText(first);

  await page.getByRole("button", { name: "Generate another" }).click();
  await expect(secret).not.toHaveText(first);
  const second = (await secret.innerText()).trim();
  expect(second.length).toBe(20);
});

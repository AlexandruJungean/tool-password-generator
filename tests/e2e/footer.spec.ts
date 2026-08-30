import { expect, test } from "@playwright/test";

const pages = ["/", "/privacy", "/terms", "/cookies", "/legal"] as const;

test("404 offers a path back to the generator", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Go to generator" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByTestId("generated-secret")).toHaveText(/\S{6,}/);
});

for (const pathname of pages) {
  test(`footer attribution is exact on ${pathname}`, async ({ page }) => {
    await page.goto(pathname);
    await expect(page).toHaveTitle(/Password Generator/);
    const footer = page.locator("footer");
    await expect(footer).toContainText("Developed by Alexandru Jungean");
    const link = footer.getByRole("link", { name: "Alexandru Jungean" });
    await expect(link).toHaveAttribute("href", "https://alexjungean.com");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    await expect(footer.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    await expect(footer.getByRole("link", { name: "Cookies" })).toHaveAttribute("href", "/cookies");
    await expect(footer.getByRole("link", { name: "Legal notice" })).toHaveAttribute("href", "/legal");
  });
}

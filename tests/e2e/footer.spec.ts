import { expect, test } from "@playwright/test";

const pages = ["/", "/privacy", "/terms", "/cookies", "/legal"] as const;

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

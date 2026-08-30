import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { OG_IMAGE, THEME_COLOR } from "@/lib/seo";

describe("social and icon metadata", () => {
  it("uses a 180×180 apple touch icon and a large OG card", () => {
    const png = readFileSync("public/apple-touch-icon.png");
    expect(png.readUInt32BE(16)).toBe(180);
    expect(png.readUInt32BE(20)).toBe(180);
    const card = readFileSync("src/app/social-card.png");
    expect(card.readUInt32BE(16)).toBe(1200);
    expect(card.readUInt32BE(20)).toBe(630);
    expect(THEME_COLOR).toBe("#222222");
    expect(OG_IMAGE.url).toBe("/opengraph-image");
    expect(OG_IMAGE.width).toBe(1200);
    expect(OG_IMAGE.height).toBe(630);

    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toMatch(/summary_large_image/);
    expect(layout).toMatch(/180x180/);
    expect(layout).toMatch(/themeColor: THEME_COLOR/);
  });
});

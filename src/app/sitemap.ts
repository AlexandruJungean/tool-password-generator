import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { INDEXABLE_PATHS } from "@/lib/legal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return INDEXABLE_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: now,
  }));
}

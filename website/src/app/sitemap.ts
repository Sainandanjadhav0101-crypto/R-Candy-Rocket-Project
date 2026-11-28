import type { MetadataRoute } from "next";
import { navItems, site } from "@/data/site";
import { docHref, getAllDocs } from "@/lib/docs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = navItems.map((item) => ({
    url: `${site.url}${item.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const docs = getAllDocs().map((entry) => ({
    url: `${site.url}${docHref(entry)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...pages, ...docs];
}

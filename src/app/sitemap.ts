import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { blogArticlesData } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const locales = siteConfig.locales;
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/applications",
    "/skills",
    "/blog",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-11-16"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date("2026-11-16"),
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }

    for (const article of blogArticlesData) {
      entries.push({
        url: `${baseUrl}/${locale}/blog/${article.slug}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}

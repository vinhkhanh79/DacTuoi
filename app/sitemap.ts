import { MetadataRoute } from "next";
import { ARTICLES, SITE_URL } from "@/lib/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/cam-nang`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_URL}${article.href}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: article.changeFrequency,
    priority: article.priority,
  }));

  return [...staticPages, ...articlePages];
}

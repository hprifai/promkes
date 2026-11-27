
import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/edukasi`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map(
    (article) => ({
      url: `${siteUrl}/edukasi/${article.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [...staticPages, ...articlePages];
}

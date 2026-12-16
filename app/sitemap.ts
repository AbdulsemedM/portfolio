import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { articles, articlePath } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${SITE.url}/resume`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...articles.map((a) => ({
      url: `${SITE.url}${articlePath(a.slug)}`,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}

import type { MetadataRoute } from "next";
import { destinations, guideArticles, SITE_URL } from "@/lib/travel-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02T00:00:00+07:00");

  const corePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/ve-cap-treo`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/kham-pha`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/cam-nang`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/tour`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/am-thuc`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/le-hoi`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/thue-xe`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/lich-trinh`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const destinationPages: MetadataRoute.Sitemap = destinations.map((item) => ({
    url: `${SITE_URL}/kham-pha/${item.id}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = guideArticles.map((article) => ({
    url: `${SITE_URL}/cam-nang/${article.id}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...corePages, ...destinationPages, ...guidePages];
}

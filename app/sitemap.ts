import type { MetadataRoute } from "next";
import { AREAS_SERVED } from "./lib/areas-served";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3200").replace(
  /\/$/,
  "",
);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/areas-served`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const areaRoutes: MetadataRoute.Sitemap = AREAS_SERVED.map((area) => ({
    url: `${BASE_URL}${area.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...coreRoutes, ...areaRoutes];
}

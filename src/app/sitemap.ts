import type { MetadataRoute } from "next";
import { APARTMENTS } from "@/lib/apartments";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/apartments`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/purchase`, changeFrequency: "monthly", priority: 0.7 },
    ...APARTMENTS.map((a) => ({
      url: `${siteUrl}/apartments/${a.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}

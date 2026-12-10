import type { MetadataRoute } from "next";
import { APARTMENTS, HOUSES, ROOM_TYPES } from "@/lib/apartments";
import { METHODS } from "@/lib/content/purchase";
import { POSTS } from "@/lib/content/journal";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";

type Entry = MetadataRoute.Sitemap[number];
const e = (path: string, priority: number, changeFrequency: Entry["changeFrequency"], lastModified: string = site.updatedAt): Entry => ({
  url: `${siteUrl}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    e("/", 1, "weekly"),
    e("/apartments", 0.9, "daily"),
    e("/floor-plans", 0.8, "weekly"),
    ...ROOM_TYPES.map((t) => e(`/floor-plans/${t.slug}`, 0.8, "weekly")),
    e("/genplan", 0.7, "monthly"),
    ...HOUSES.map((h) => e(`/houses/${h.id}`, 0.7, "weekly")),
    e("/location", 0.7, "monthly"),
    e("/purchase", 0.8, "monthly"),
    ...METHODS.map((m) => e(`/purchase/${m.slug}`, 0.7, "monthly")),
    e("/progress", 0.6, "monthly"),
    e("/about", 0.6, "yearly"),
    e("/faq", 0.7, "monthly"),
    e("/contacts", 0.6, "yearly"),
    e("/documents", 0.4, "monthly"),
    e("/journal", 0.6, "weekly"),
    ...POSTS.map((p) => e(`/journal/${p.slug}`, 0.5, "yearly", p.date)),
    e("/privacy", 0.2, "yearly"),
    ...APARTMENTS.map((a) => e(`/apartments/${a.id}`, 0.6, "weekly")),
  ];
}

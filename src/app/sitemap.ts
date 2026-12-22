import type { MetadataRoute } from "next";
import balcony from "@/assets/photos/balcony.jpg";
import construction from "@/assets/photos/construction.jpg";
import genplan from "@/assets/photos/genplan.jpg";
import hero from "@/assets/photos/hero.jpg";
import streets from "@/assets/photos/streets.jpg";
import { APARTMENTS, HOUSES, LAYOUTS, ROOM_TYPES, layoutsOf } from "@/lib/apartments";
import { POSTS } from "@/lib/content/journal";
import { REPORTS } from "@/lib/content/project";
import { METHODS } from "@/lib/content/purchase";
import { abs, socialPath } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Every indexable page with the date of its last change and its pictures. `priority` and
 * `changefreq` are left out because search engines ignore them.
 */
const page = (path: string, images: string[] = [], lastModified: string = site.updatedAt): MetadataRoute.Sitemap[number] => ({
  url: abs(path),
  lastModified,
  ...(images.length ? { images: images.map(abs) } : {}),
});
const plan = (key: string) => `/plans/${key}.svg`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("/", [hero.src, genplan.src, balcony.src]),
    page("/apartments", LAYOUTS.map((l) => plan(l.key))),
    page("/prices"),
    page("/floor-plans", LAYOUTS.map((l) => plan(l.key))),
    ...ROOM_TYPES.map((t) => page(`/floor-plans/${t.slug}`, layoutsOf(t.rooms).map((l) => plan(l.key)))),
    page("/genplan", [genplan.src]),
    ...HOUSES.map((h) => page(`/houses/${h.id}`, [socialPath(`house-${h.id}`)])),
    page("/location", [streets.src, socialPath("location")]),
    page("/purchase"),
    ...METHODS.map((m) => page(`/purchase/${m.slug}`, [socialPath(`purchase-${m.slug}`)])),
    page("/progress", REPORTS.flatMap((r) => r.photos.map((p) => p.src.src)), REPORTS[0].date),
    page("/about", [construction.src]),
    page("/faq"),
    page("/contacts"),
    page("/documents"),
    page("/journal"),
    ...POSTS.map((p) => page(`/journal/${p.slug}`, [socialPath(`journal-${p.slug}`)], p.updated ?? p.date)),
    page("/privacy"),
    ...APARTMENTS.map((a) => page(`/apartments/${a.id}`, [plan(a.layout.key)])),
  ];
}

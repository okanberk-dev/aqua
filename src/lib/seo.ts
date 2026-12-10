import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { site } from "./site";
import { siteUrl } from "./url";

export const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`);

/**
 * Metadata for a content page: title, description, canonical URL and social cards.
 * Without `image` the site-wide opengraph-image is used.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  noindex,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: StaticImageData;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
}): Metadata {
  const images = image ? [{ url: image.src, width: image.width, height: image.height, alt: imageAlt ?? title }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_GB",
      type,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime, modifiedTime: site.updatedAt } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

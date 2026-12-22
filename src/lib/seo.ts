import type { Metadata } from "next";
import { plain } from "./format";
import { site } from "./site";
import { CARDS, SOCIAL_SIZE } from "./social";
import { siteUrl } from "./url";

export const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`);

/** address of a social image; the pictures are drawn in app/social/[file]/route.tsx */
export const socialPath = (card: string) => `/social/${card}.png`;

/**
 * Metadata for a page: title, description, canonical address and social cards.
 *
 * - `title` stays under 43 characters: " | AQUA Residence" is added by the layout, and search
 *   results cut titles at about 60.
 * - `description` stays between 110 and 160 characters.
 * - `card` is a key from lib/social.ts.
 */
export function pageMeta({
  title,
  description: text,
  path,
  card,
  type = "website",
  noindex,
  publishedTime,
  modifiedTime,
  section,
}: {
  title: string;
  description: string;
  path: string;
  card: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
}): Metadata {
  const c = CARDS[card];
  if (!c) throw new Error(`There is no social card “${card}” in lib/social.ts`);
  const description = plain(text);
  const image = { url: socialPath(card), ...SOCIAL_SIZE, type: "image/png", alt: c.alt };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.name}, journal` }] } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_GB",
      images: [image],
      ...(type === "article" ? { type, publishedTime, modifiedTime, section, authors: [abs("/about")] } : { type }),
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

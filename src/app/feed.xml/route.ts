import { POSTS } from "@/lib/content/journal";
import { abs, socialPath } from "@/lib/seo";
import { site } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(`${iso}T09:00:00Z`).toUTCString();

/** RSS feed of the journal, linked from the head of every page. */
export function GET() {
  const items = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(`${site.name}, journal`)}</title>
<link>${abs("/journal")}</link>
<atom:link href="${abs("/feed.xml")}" rel="self" type="application/rss+xml"/>
<description>Guides to choosing, buying and living at Blue Lake</description>
<language>en-GB</language>
<lastBuildDate>${rfc822(site.updatedAt)}</lastBuildDate>
${items
  .map(
    (p) => `<item>
<title>${esc(p.title)}</title>
<link>${abs(`/journal/${p.slug}`)}</link>
<guid isPermaLink="true">${abs(`/journal/${p.slug}`)}</guid>
<pubDate>${rfc822(p.date)}</pubDate>
<category>${esc(p.tag)}</category>
<description>${esc(p.lead)}</description>
<enclosure url="${abs(socialPath(`journal-${p.slug}`))}" type="image/png" length="0"/>
</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}

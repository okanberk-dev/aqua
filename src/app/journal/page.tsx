import Link from "next/link";
import { PostArt } from "@/components/journal/PostArt";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { keep } from "@/components/ui/keep";
import { POSTS, readTime } from "@/lib/content/journal";
import { date } from "@/lib/format";
import { itemList, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Journal: guides for home buyers",
  description: `Guides from the team behind ${site.name}: how to choose a flat layout, how buying off-plan works from reservation to keys, and what life at Blue Lake is like.`,
  path: "/journal",
  card: "journal",
};
export const metadata = pageMeta(META);

export default function JournalPage() {
  const path = crumbs({ label: "Journal" });
  return (
    <>
      <PageIntro path={path} title="Guides for buyers" lead="How to choose a layout, what happens between the reservation and the keys, and what it is like to live at Blue Lake. Written by our sales team and engineers." />

      <section aria-label="Guides" className="wrap pb-16 md:pb-24">
        <ul>
          {POSTS.map((p, i) => (
            <li key={p.slug} className="group relative grid gap-x-12 gap-y-6 border-t border-line py-10 md:grid-cols-12 md:py-14">
              <PostArt slug={p.slug} eager={i === 0} className="aspect-[16/10] w-full md:col-span-5" />
              <div className="md:col-span-7">
                <h2 className="t-h2">
                  <Link href={`/journal/${p.slug}`} className="underline decoration-transparent decoration-2 underline-offset-[0.16em] after:absolute after:inset-0 after:content-[''] group-hover:decoration-lake">
                    {keep(p.title)}
                  </Link>
                </h2>
                <p className="t-lead mt-4 max-w-[56ch]">{keep(p.description)}</p>
                <p className="mt-4 text-lake-soft">
                  {readTime(p)} to read, updated <time dateTime={p.updated ?? p.date}>{date(p.updated ?? p.date)}</time>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <VisitBand />

      <JsonLd
        data={pageGraph({
          ...META,
          type: "CollectionPage",
          name: META.title,
          crumbs: path,
          main: abs("/journal#list"),
          extra: [itemList("/journal", "Guides for buyers", POSTS.map((p) => ({ url: `/journal/${p.slug}`, name: p.title })))],
        })}
      />
    </>
  );
}

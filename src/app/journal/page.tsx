import Image from "next/image";
import Link from "next/link";
import { POSTS } from "@/lib/content/journal";
import { pageMeta } from "@/lib/seo";
import { itemList } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export const metadata = pageMeta({
  title: "Journal: guides for buyers",
  description: `Guides from the ${site.name} team: choosing a layout, buying off-plan step by step, and life around Blue Lake.`,
  path: "/journal",
});

export default function JournalPage() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Journal" }]}
        title="Journal"
        lead="Practical guides from our sales and engineering teams: how to choose a layout, how buying off-plan works and what life is like around Blue Lake."
      />

      <section className="wrap pb-20 md:pb-28" aria-label="Articles">
        <Reveal>
          <Link href={`/journal/${first.slug}`} className="group grid-12 gap-y-6">
            <div className="relative col-span-4 aspect-[4/3] overflow-hidden rounded-card md:col-span-7 md:aspect-[16/10]">
              <Image src={first.image} alt={first.imageAlt} fill placeholder="blur" sizes="(min-width: 768px) 58vw, 100vw" className="img-zoom object-cover" />
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-5">
              <p className="t-label">
                {first.tag} · <time dateTime={first.date}>{fmt.format(new Date(`${first.date}T12:00:00Z`))}</time> · {first.readMin} min read
              </p>
              <h2 className="t-h2 mt-4 group-hover:opacity-70">{first.title}</h2>
              <p className="t-body mt-4 max-w-[48ch]">{first.description}</p>
            </div>
          </Link>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-x-4 gap-y-12 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-card">
                  <Image src={p.image} alt={p.imageAlt} fill placeholder="blur" sizes="(min-width: 768px) 48vw, 100vw" className="img-zoom object-cover" />
                </div>
                <p className="t-label mt-5">
                  {p.tag} · <time dateTime={p.date}>{fmt.format(new Date(`${p.date}T12:00:00Z`))}</time> · {p.readMin} min read
                </p>
                <h2 className="t-h3 mt-3 group-hover:opacity-70">{p.title}</h2>
                <p className="t-body mt-3 max-w-[52ch]">{p.description}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <JsonLd data={itemList("Journal", POSTS.map((p) => ({ url: `/journal/${p.slug}`, name: p.title })))} />
    </>
  );
}

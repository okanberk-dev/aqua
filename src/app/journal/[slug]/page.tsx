import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost, wordsOf } from "@/lib/content/journal";
import { pageMeta } from "@/lib/seo";
import { article } from "@/lib/schema";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBlock } from "@/components/page/CtaBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { IconArrowRight } from "@/components/ui/Icons";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return { title: "Not found" };
  return pageMeta({
    title: p.title,
    description: p.description,
    path: `/journal/${p.slug}`,
    image: p.image,
    imageAlt: p.imageAlt,
    type: "article",
    publishedTime: p.date,
  });
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== p.slug);

  return (
    <>
      <article>
        <header className="wrap pb-10 pt-4 md:pb-14">
          <Breadcrumbs items={[{ href: "/", label: "Main" }, { href: "/journal", label: "Journal" }, { label: p.title }]} />
          <div className="mx-auto mt-10 max-w-[880px] md:mt-14">
            <p className="t-label">
              {p.tag} · <time dateTime={p.date}>{fmt.format(new Date(`${p.date}T12:00:00Z`))}</time> · {p.readMin} min read · by {site.developer.name}
            </p>
            <h1 className="t-h1 anim-rise mt-5">{p.title}</h1>
            <p className="mt-6 text-[16px] leading-[1.45] tracking-[-0.01em] text-ash-70 xl:text-[19px]">{p.lead}</p>
          </div>
        </header>

        <div className="wrap">
          <div className="relative aspect-[16/9] overflow-hidden rounded-card md:aspect-[21/9] md:rounded-frame">
            <Image src={p.image} alt={p.imageAlt} fill preload placeholder="blur" sizes="100vw" className="object-cover" />
          </div>
        </div>

        <div className="wrap section-y !pt-12 md:!pt-16">
          <div className="mx-auto max-w-[720px] text-[15px] leading-[1.6] tracking-[-0.01em] xl:text-[17px]">
            {p.body.map((b, i) => {
              if (b.type === "h2")
                return (
                  <h2 key={i} className="t-h3 mb-4 mt-12 first:mt-0">
                    {b.text}
                  </h2>
                );
              if (b.type === "list")
                return (
                  <ul key={i} className="my-5 flex flex-col gap-2">
                    {b.items.map((it) => (
                      <li key={it} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-ink">
                        {it}
                      </li>
                    ))}
                  </ul>
                );
              if (b.type === "tip")
                return (
                  <aside key={i} className="my-8 rounded-sm bg-apricot/40 p-5 text-[14px] leading-snug xl:text-[15px]">
                    <span className="t-label mb-2 block !text-ink">Tip</span>
                    {b.text}
                  </aside>
                );
              return (
                <p key={i} className="my-4 text-ash-70">
                  {b.text}
                </p>
              );
            })}

            <nav aria-label="Related pages" className="mt-14 border-t border-ash-12 pt-6">
              <p className="t-label mb-3">Read next</p>
              <ul>
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="t-ui flex items-center justify-between border-b border-ash-12 py-3 hover:opacity-60">
                      {r.label} <IconArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </article>

      <section className="wrap pb-20 md:pb-28" aria-label="More articles">
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/journal/${o.slug}`} className="group grid h-full grid-cols-[120px_1fr] gap-4 rounded-sm bg-surface-2 p-3 transition-colors hover:bg-surface md:grid-cols-[160px_1fr]">
                <span className="relative aspect-square overflow-hidden rounded-[4px]">
                  <Image src={o.image} alt="" fill placeholder="blur" sizes="160px" className="object-cover" />
                </span>
                <span className="flex flex-col justify-between py-1">
                  <span className="t-label">{o.tag}</span>
                  <span className="text-[16px] leading-tight tracking-[-0.03em] xl:text-[20px]">{o.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBlock title="Questions about buying?" text="Our managers will answer and send you the plans and prices of the apartments you like." context={p.title} />

      <JsonLd data={article(p, wordsOf(p))} />
    </>
  );
}

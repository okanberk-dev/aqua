import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArt } from "@/components/journal/PostArt";
import { FaqList } from "@/components/page/FaqList";
import { LinkList } from "@/components/page/LinkList";
import { crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { keep } from "@/components/ui/keep";
import { POSTS, anchor, getPost, readTime, wordsOf, type Block, type Post } from "@/lib/content/journal";
import { cx, date } from "@/lib/format";
import { article, faqPage, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

const metaOf = (p: Post) => ({ title: p.metaTitle, description: p.description, path: `/journal/${p.slug}`, card: `journal-${p.slug}` });

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? pageMeta({ ...metaOf(p), type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, section: p.tag }) : { title: "There is no such guide" };
}

/** "Daylight. Find the windows first." → the first sentence of a list item is its heading */
function Item({ text }: { text: string }) {
  const m = text.match(/^([^.:]{3,40})([.:]) ([^]+)$/);
  return m ? (
    <>
      <strong>
        {m[1]}
        {m[2]}
      </strong>{" "}
      {keep(m[3])}
    </>
  ) : (
    keep(text)
  );
}

function Body({ block: b }: { block: Block }) {
  switch (b.type) {
    case "h2":
      return (
        <h2 id={anchor(b.text)} className="scroll-mt-28">
          {b.text}
        </h2>
      );
    case "list":
      return (
        <ul>
          {b.items.map((x) => (
            <li key={x}>
              <Item text={x} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol>
          {b.items.map((x) => (
            <li key={x}>
              <Item text={x} />
            </li>
          ))}
        </ol>
      );
    case "table": {
      // The first column names the row, the last is a remark, figures are between them. The roles keep
      // it a table for screen readers on phones, where .fold changes how the rows are laid out.
      const last = b.head.length - 1;
      const kind = (i: number) => (i === 0 ? undefined : i === last ? "md:!pl-6" : "n");
      return (
        <table role="table" className="table fold text-[17px] leading-snug" style={{ ["--fold" as string]: `minmax(0, 1fr) ${last === 3 ? "100px 76px" : "64px"}` }}>
          <thead role="rowgroup">
            <tr role="row">
              {b.head.map((h, i) => (
                <th key={h} role="columnheader" scope="col" className={cx(kind(i), i === last && "max-md:sr-only")}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {b.rows.map((r) => (
              <tr key={r[0]} role="row">
                {r.map((c, i) =>
                  i ? (
                    <td key={i} role="cell" className={kind(i)}>
                      {c}
                    </td>
                  ) : (
                    <th key={i} role="rowheader" scope="row">
                      {c}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    case "tip":
      return <p className="border-l-[3px] border-lake bg-mist px-6 py-5">{keep(b.text)}</p>;
    default:
      return <p>{keep(b.text)}</p>;
  }
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = crumbs({ href: "/journal", label: "Journal" }, { label: p.metaTitle });
  const meta = metaOf(p);
  const heads = p.body.flatMap((b) => (b.type === "h2" ? [b.text] : []));

  return (
    <>
      <article>
        <header className="wrap pb-10 pt-5 md:pb-14 md:pt-7">
          <Breadcrumbs items={path} />
          <div className="mt-7 grid gap-x-12 gap-y-6 md:mt-12 lg:grid-cols-12">
            <h1 className="t-h1 lg:col-span-10">{keep(p.title)}</h1>
            <p className="text-lake-soft lg:col-span-12">
              By {site.developer.name}. Published <time dateTime={p.date}>{date(p.date)}</time>
              {p.updated && (
                <>
                  , updated <time dateTime={p.updated}>{date(p.updated)}</time>
                </>
              )}
              . {readTime(p)} to read.
            </p>
          </div>
        </header>
        <PostArt slug={p.slug} eager className="h-[clamp(220px,32vw,560px)] w-full" />

        <div className="wrap grid gap-x-12 gap-y-12 py-12 md:py-20 lg:grid-cols-12">
          <nav aria-label="In this guide" className="lg:order-2 lg:col-span-3 lg:col-start-10">
            <div className="border-t-[1.5px] border-lake pt-4 lg:sticky lg:top-28">
              <h2 className="font-semibold">In this guide</h2>
              <ul className="mt-2">
                {[...heads, ...(p.faq?.length ? ["Questions"] : [])].map((h) => (
                  <li key={h}>
                    <a href={`#${anchor(h)}`} className="flex min-h-11 items-center leading-snug underline decoration-field underline-offset-4 hover:decoration-lake">
                      {h}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="min-w-0 lg:order-1 lg:col-span-8">
            <p data-answer className="t-fig max-w-[36em] text-[clamp(20px,1.7vw,25px)] !leading-[1.45]">
              {keep(p.lead)}
            </p>
            <div className="prose mt-10 max-w-[68ch] text-[18px] leading-[1.65]">
              {p.body.map((b, i) => (
                <Body key={i} block={b} />
              ))}
            </div>
            {p.faq && p.faq.length > 0 && (
              <section aria-labelledby="questions" className="mt-14">
                <h2 id="questions" className="t-h2 mb-6 scroll-mt-28 !text-[clamp(24px,2.1vw,32px)]">
                  Questions
                </h2>
                <FaqList items={p.faq} open={p.faq.length} />
              </section>
            )}
          </div>
        </div>
      </article>

      <section aria-labelledby="next" className="wrap pb-16 md:pb-24">
        <h2 id="next" className="t-h2 mb-8">
          Where to go from here
        </h2>
        <LinkList
          links={[
            ...p.related.map((r) => ({ href: r.href, title: r.label })),
            ...POSTS.filter((x) => x.slug !== p.slug).map((x) => ({ href: `/journal/${x.slug}`, title: x.title })),
          ]}
        />
      </section>

      <VisitBand />

      <JsonLd
        data={pageGraph({
          ...meta,
          name: p.title,
          crumbs: path,
          modified: p.updated ?? p.date,
          main: abs(`${meta.path}#article`),
          extra: [article(p, wordsOf(p)), ...(p.faq ? [faqPage(p.faq, meta.path)] : [])],
        })}
      />
    </>
  );
}

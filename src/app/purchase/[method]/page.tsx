import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import genplan from "@/assets/photos/genplan.jpg";
import { Facts } from "@/components/page/Facts";
import { FaqList } from "@/components/page/FaqList";
import { LinkList } from "@/components/page/LinkList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { Calculator } from "@/components/purchase/Calculator";
import { PriceExample } from "@/components/purchase/PriceExample";
import { JsonLd } from "@/components/seo/JsonLd";
import { METHODS, getMethod, type Method } from "@/lib/content/purchase";
import { faqPage, howTo, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return METHODS.map((m) => ({ method: m.slug }));
}

const metaOf = (m: Method) => ({ title: m.metaTitle, description: m.description, path: `/purchase/${m.slug}`, card: `purchase-${m.slug}` });

export async function generateMetadata({ params }: PageProps<"/purchase/[method]">): Promise<Metadata> {
  const m = getMethod((await params).method);
  return m ? pageMeta(metaOf(m)) : { title: "There is no such way to pay" };
}

export default async function MethodPage({ params }: PageProps<"/purchase/[method]">) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const path = crumbs({ href: "/purchase", label: "Buying" }, { label: m.name });
  const meta = metaOf(m);
  const mortgage = m.slug === "mortgage";

  return (
    <>
      <PageIntro path={path} title={m.title} lead={m.summary} updated />

      <section aria-label="Terms in short" className="wrap grid gap-x-12 gap-y-10 pb-16 md:pb-24 lg:grid-cols-12 lg:items-start">
        {m.slug === "remote-purchase" ? (
          <Image src={genplan} alt={`${site.name} from above, as you see it on the video tour: six houses around lawns and a sports ground`} sizes="(min-width: 1024px) 90vw, 160vw" preload placeholder="blur" className="aspect-[3/2] w-full object-cover lg:col-span-7" />
        ) : (
          <PriceExample slug={m.slug} className="lg:col-span-7 lg:min-h-[460px]" />
        )}
        <div className="lg:col-span-5">
          <Facts items={m.facts} />
          {mortgage && (
            <a href="#calculator" className="btn btn-solid mt-8">
              Work out your payment
            </a>
          )}
        </div>
      </section>

      <section aria-labelledby="steps" className="bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
          <h2 id="steps" className="t-h2 lg:col-span-4">
            How it works
          </h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {m.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[52px_1fr] border-t border-field/50 py-6 first:border-0 first:pt-0 md:grid-cols-[84px_1fr]">
                <span aria-hidden className="t-fig text-[34px] leading-none">
                  {i + 1}
                </span>
                <div>
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="mt-1.5 max-w-[56ch]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {mortgage && (
        <section aria-labelledby="calc" className="wrap pt-16 md:pt-24 xl:pt-32">
          <SectionHead id="calc" title="What would it cost you?" text="Change the price, the deposit and the term. The banks reorder themselves, lowest payment first." />
          <Calculator />
        </section>
      )}

      <section aria-label="Is it right for you?" className="wrap section grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {(
          [
            ["A good choice if", m.goodFor],
            ["Less so if", m.notFor],
            ["Conditions", m.conditions],
          ] as const
        ).map(([title, items]) => (
          <div key={title}>
            <h2 className="t-h3 border-b-[1.5px] border-lake pb-3">{title}</h2>
            <ul>
              {items.map((x) => (
                <li key={x} className="border-b border-line py-3.5">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          Questions about it
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={m.faq} open={1} />
        </div>
      </section>

      <section aria-labelledby="other" className="wrap pb-16 md:pb-24">
        <SectionHead
          id="other"
          title="Other ways to buy"
          action={
            <Link href="/purchase" className="btn btn-line">
              Compare them
            </Link>
          }
        />
        <LinkList links={METHODS.filter((x) => x.slug !== m.slug).map((x) => ({ href: `/purchase/${x.slug}`, title: x.name, text: x.sub }))} />
      </section>

      <VisitBand
        title={mortgage ? "Get offers from eight banks at once" : "Work it out for your home"}
        text={mortgage ? "You send one application. We compare the answers with you and tell you which documents each bank needs." : `Tell us which home you like. We work out the exact sums and dates for you, by phone or at the pavilion.`}
        kind={mortgage ? "request" : "callback"}
        button={mortgage ? "Get mortgage offers" : "Request a call"}
        context={m.name}
      />

      <JsonLd data={pageGraph({ ...meta, name: m.title, crumbs: path, main: abs(`${meta.path}#steps`), extra: [howTo(`${m.title}: ${site.name}`, m.steps, meta.path), faqPage(m.faq, meta.path)] })} />
    </>
  );
}

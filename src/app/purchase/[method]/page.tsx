import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { METHODS, getMethod } from "@/lib/content/purchase";
import { pageMeta } from "@/lib/seo";
import { howTo } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { Facts } from "@/components/page/Facts";
import { FaqList } from "@/components/page/FaqList";
import { SectionHead } from "@/components/page/SectionHead";
import { LinkGrid } from "@/components/page/LinkGrid";
import { CtaBlock } from "@/components/page/CtaBlock";
import { Calculator } from "@/components/purchase/Calculator";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return METHODS.map((m) => ({ method: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/purchase/[method]">): Promise<Metadata> {
  const m = getMethod((await params).method);
  if (!m) return { title: "Not found" };
  return pageMeta({
    title: `${m.name} ${m.accent}: how it works`,
    description: m.summary.length > 158 ? `${m.summary.slice(0, m.summary.lastIndexOf(" ", 155))}…` : m.summary,
    path: `/purchase/${m.slug}`,
    image: m.image,
    imageAlt: m.name,
  });
}

export default async function MethodPage({ params }: PageProps<"/purchase/[method]">) {
  const m = getMethod((await params).method);
  if (!m) notFound();
  const path = `/purchase/${m.slug}`;

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { href: "/purchase", label: "Ways to purchase" }, { label: m.name }]}
        title={
          <>
            {m.name} <span className="text-orange">{m.accent}</span>
          </>
        }
        lead={m.summary}
      >
        <div className="col-span-4 md:col-span-12">
          <Facts items={m.facts} />
        </div>
      </PageIntro>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="how">
        <SectionHead id="how" title="How it works" />
        <div className="grid-12 gap-y-6">
          <ol className="col-span-4 md:col-span-7">
            {m.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="grid grid-cols-[48px_1fr] gap-4 border-b border-ash-12 py-6 first:pt-0 xl:grid-cols-[72px_1fr]">
                <span className="t-h3 text-ash-40">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <h3 className="t-ui">{s.title}</h3>
                  <p className="t-body mt-2">{s.text}</p>
                </span>
              </Reveal>
            ))}
          </ol>
          <div className="relative col-span-4 min-h-[320px] overflow-hidden rounded-card md:col-span-5">
            <Image src={m.image} alt="" fill placeholder="blur" sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {m.slug === "mortgage" && (
        <section className="wrap pb-20 md:pb-28" aria-labelledby="calc">
          <SectionHead id="calc" title="Calculate your payment" />
          <Calculator />
        </section>
      )}

      <section className="wrap pb-20 md:pb-28" aria-labelledby="conditions">
        <SectionHead id="conditions" title="Conditions" />
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {m.conditions.map((c) => (
            <li key={c} className="rounded-sm bg-surface-2 p-5 text-[13px] leading-snug xl:p-6 xl:text-[15px]">
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <SectionHead title="Questions" />
        <FaqList items={m.faq} schemaPath={path} open={1} />
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Other ways to purchase">
        <SectionHead
          title="Other ways"
          action={
            <Link href="/apartments" className="btn btn-line btn-sm">
              Choose an apartment
            </Link>
          }
        />
        <LinkGrid
          cols={4}
          links={METHODS.filter((x) => x.slug !== m.slug).map((x) => ({ href: `/purchase/${x.slug}`, title: x.name, text: x.sub, meta: x.accent }))}
        />
      </section>

      <CtaBlock title={`${m.name}: get a personal offer`} text={`Our team will calculate the exact terms for the apartment you like in ${site.name}.`} kind="request" context={m.name} button="Get an offer" />

      <JsonLd data={howTo(`How to buy an apartment in ${site.name}: ${m.name.toLowerCase()}`, m.steps, path)} />
    </>
  );
}

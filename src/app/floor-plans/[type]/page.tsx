import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HOUSES, ROOM_TYPES, byRooms, getRoomType, layoutsOf, mortgageFrom, statsOf, titleOf } from "@/lib/apartments";
import { area, money } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { itemList } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { Facts } from "@/components/page/Facts";
import { FaqList } from "@/components/page/FaqList";
import { CtaBlock } from "@/components/page/CtaBlock";
import { SectionHead } from "@/components/page/SectionHead";
import { LinkGrid } from "@/components/page/LinkGrid";
import { ApartmentCard } from "@/components/apartments/ApartmentCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return ROOM_TYPES.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/floor-plans/[type]">): Promise<Metadata> {
  const t = getRoomType((await params).type);
  if (!t) return { title: "Not found" };
  const s = statsOf(byRooms(t.rooms));
  return pageMeta({
    title: `${t.plural} for sale – from ${money(s.minPrice)}`,
    description: `${s.count} ${t.plural.toLowerCase()} for sale in ${site.name}, ${site.location.city}: ${area(Math.floor(s.minArea))}–${area(Math.ceil(s.maxArea))}, from ${money(s.minPrice)}. Floor plans, prices and mortgage from 3%.`,
    path: `/floor-plans/${t.slug}`,
    image: layoutsOf(t.rooms)[0]?.image,
    imageAlt: `${t.name} floor plan`,
  });
}

export default async function RoomTypePage({ params }: PageProps<"/floor-plans/[type]">) {
  const t = getRoomType((await params).type);
  if (!t) notFound();
  const list = byRooms(t.rooms);
  const s = statsOf(list);
  const layouts = layoutsOf(t.rooms);
  const cheapest = [...list].sort((a, b) => a.price - b.price).slice(0, 8);
  const houses = HOUSES.filter((h) => list.some((a) => a.house === h.id)).map((h) => h.id);
  const lower = t.plural.toLowerCase();
  const catalogHref = `/apartments?rooms=${t.rooms}`;

  const faq = [
    { q: `How much does a ${t.name.toLowerCase()} cost in ${site.name}?`, a: `From ${money(s.minPrice)} to ${money(s.maxPrice)}, or from ${money(s.minPpm)} per m². With a mortgage from 3% the payment starts at about ${money(mortgageFrom(s.minPrice))} a month.` },
    { q: `What size are the ${lower}?`, a: `From ${area(s.minArea)} to ${area(s.maxArea)}, in ${layouts.length} different layouts.` },
    { q: `Which houses have ${lower}?`, a: `${lower.charAt(0).toUpperCase() + lower.slice(1)} are on sale in House ${houses.join(", House ")}. Keys are handed over between Q4 2026 and Q4 2027 depending on the house.` },
    { q: `Who is a ${t.name.toLowerCase()} best for?`, a: `${t.intro} It is a good fit for ${t.suits}.` },
  ];

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { href: "/floor-plans", label: "Floor plans" }, { label: t.plural }]}
        title={`${t.plural} in ${site.brand}`}
        lead={`There are ${s.count} ${lower} for sale in ${site.name} in ${site.location.city}, from ${area(s.minArea)} to ${area(s.maxArea)} and priced from ${money(s.minPrice)}. ${t.intro}`}
      >
        <div className="col-span-4 md:col-span-12">
          <Facts
            items={[
              ["On sale", `${s.count} apartments`],
              ["Area", `${area(Math.floor(s.minArea))} – ${area(Math.ceil(s.maxArea))}`],
              ["Price from", money(s.minPrice)],
              ["Per m² from", money(s.minPpm)],
              ["Mortgage from", `${money(mortgageFrom(s.minPrice))}/month`],
            ]}
          />
        </div>
      </PageIntro>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="layouts">
        <SectionHead id="layouts" title={`${layouts.length} layouts`} text="Every apartment page has the exact plan with dimensions, finishing options and its position in the building." />
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {layouts.map((l, i) => {
            const own = list.filter((a) => a.layout.key === l.key);
            const ls = statsOf(own);
            return (
              <Reveal as="li" key={l.key} delay={i * 80} className="flex flex-col rounded-sm bg-surface p-4 xl:p-5">
                <div className="flex aspect-[4/3] items-center justify-center">
                  <Image src={l.image} alt={`${t.name} layout ${i + 1}, about ${l.baseArea} m²`} sizes="(min-width: 1280px) 30vw, 90vw" className="max-h-[86%] w-auto max-w-[86%] object-contain" />
                </div>
                <div className="mt-4 flex items-end justify-between gap-4 border-t border-ash-25 pt-4">
                  <div>
                    <p className="t-ui">Layout {String.fromCharCode(65 + i)}</p>
                    <p className="t-label mt-1">
                      {own.length ? `${own.length} on sale · ${area(Math.floor(ls.minArea))}–${area(Math.ceil(ls.maxArea))}` : "Sold out"}
                    </p>
                  </div>
                  {own.length > 0 && <p className="t-ui">from {money(ls.minPrice)}</p>}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="best-prices">
        <SectionHead
          id="best-prices"
          title="Best prices now"
          action={
            <Link href={catalogHref} className="btn btn-line btn-sm">
              All {s.count} {lower}
            </Link>
          }
        />
        <ul className="grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {cheapest.map((a) => (
            <li key={a.id}>
              <ApartmentCard a={a} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <SectionHead title={`Questions about ${lower}`} />
        <FaqList items={faq} schemaPath={`/floor-plans/${t.slug}`} open={1} />
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Other apartment types">
        <SectionHead title="Other types" />
        <LinkGrid
          links={ROOM_TYPES.filter((x) => x.slug !== t.slug).map((x) => ({
            href: `/floor-plans/${x.slug}`,
            title: x.plural,
            text: `Best for ${x.suits}.`,
            meta: `from ${money(statsOf(byRooms(x.rooms)).minPrice)}`,
          }))}
        />
      </section>

      <CtaBlock title={`Book a viewing of the ${t.name.toLowerCase()} show flat`} text="Show flats are open daily in House 1. We will also send you the plans and prices of the apartments you like." kind="advice" context={t.plural} button="Book a viewing" />

      <JsonLd data={itemList(`${t.plural} for sale in ${site.name}`, cheapest.map((a) => ({ url: `/apartments/${a.id}`, name: titleOf(a) })))} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Row } from "@/components/facade/Row";
import { HomesTable } from "@/components/homes/HomesTable";
import { FaqList } from "@/components/page/FaqList";
import { LinkList } from "@/components/page/LinkList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { PlanWithRooms } from "@/components/plan/PlanWithRooms";
import { ScaleBar } from "@/components/plan/ScaleBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { keep } from "@/components/ui/keep";
import { APARTMENTS, HOUSES, ROOM_TYPES, byRooms, getRoomType, layoutsOf, mortgageFrom, statsOf, type Layout, type RoomType } from "@/lib/apartments";
import type { QA } from "@/lib/content/purchase";
import { area, money, plural } from "@/lib/format";
import { PLANS, bathroomsOf } from "@/lib/plans";
import { faqPage, homeItems, itemList, offersOf, pageGraph, planNode } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return ROOM_TYPES.map((t) => ({ type: t.slug }));
}

const metaOf = (t: RoomType) => {
  const s = statsOf(byRooms(t.rooms));
  return {
    title: `${t.plural} for sale from ${money(s.minPrice)}`,
    description: `${s.count} new ${t.plural.toLowerCase()} for sale by Blue Lake in ${site.location.city}: ${Math.floor(s.minArea)} to ${area(Math.ceil(s.maxArea))}, ${money(s.minPrice)} to ${money(s.maxPrice)}. Floor plans with room sizes, prices and houses.`,
    path: `/floor-plans/${t.slug}`,
    card: `type-${t.slug}`,
  };
};

export async function generateMetadata({ params }: PageProps<"/floor-plans/[type]">): Promise<Metadata> {
  const t = getRoomType((await params).type);
  return t ? pageMeta(metaOf(t)) : { title: "There is no such type" };
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const SIDES: Record<Layout["sides"], string> = { standard: "daylight from one side", corner: "daylight from two sides", "three-sided": "daylight from three sides" };
const describe = (l: Layout) => {
  const b = bathroomsOf(PLANS[l.key]);
  return [
    l.openPlan ? "a kitchen open to the living room" : "a separate kitchen",
    b.toilets ? "a bathroom and a separate toilet" : b.full > 1 ? `${b.full} bathrooms` : "one bathroom",
    ...(l.outdoor ? [`a ${l.outdoor.toLowerCase()}`] : []),
    SIDES[l.sides],
  ];
};

export default async function TypePage({ params }: PageProps<"/floor-plans/[type]">) {
  const t = getRoomType((await params).type);
  if (!t) notFound();
  const homes = byRooms(t.rooms).sort((a, b) => a.price - b.price);
  const s = statsOf(homes);
  const layouts = layoutsOf(t.rooms);
  const widest = Math.max(...layouts.map((l) => l.w));
  const houses = HOUSES.filter((h) => homes.some((a) => a.house === h.id));
  const lower = t.plural.toLowerCase();
  const path = crumbs({ href: "/floor-plans", label: "Floor plans" }, { label: t.plural });
  const meta = metaOf(t);

  const faq: QA[] = [
    {
      q: `How much does a ${t.name.toLowerCase()} cost in ${site.name}?`,
      a: `Between ${money(s.minPrice)} and ${money(s.maxPrice)}; the lowest price per m² is ${money(s.minPpm)}. With a 15% deposit and a 30-year mortgage at 3%, the cheapest one costs about ${money(mortgageFrom(s.minPrice))} a month.`,
    },
    { q: `How large are the ${lower}?`, a: `From ${area(s.minArea)} to ${area(s.maxArea)}, on ${layouts.length} different plans.` },
    {
      q: `Which houses have ${lower}, and when are the keys?`,
      a: `${houses.length === HOUSES.length ? "All six houses" : `Houses ${list(houses.map((h) => h.id))}`} have them. Keys are due in Q4 2026 for Houses 1 and 2, in Q2 2027 for Houses 3 and 4, and in Q4 2027 for Houses 5 and 6.`,
    },
    { q: `Who are ${lower} good for?`, a: `They suit ${t.suits}. ${t.intro}` },
  ];

  return (
    <>
      <div className="on-dusk bg-dusk">
        <PageIntro path={path} title={t.plural} lead={`${plural(s.count, "home")} for sale, ${Math.floor(s.minArea)} to ${area(Math.ceil(s.maxArea))}, from ${money(s.minPrice)} to ${money(s.maxPrice)}. ${t.intro}`} />
        <Row lit={homes} />
      </div>

      <section aria-labelledby="plans" className="wrap section">
        <SectionHead id="plans" title={`${layouts.length === 2 ? "Two" : "Three"} plans, one scale`} text="The figures in the rooms are square metres for an average home with that plan. Each home’s own page has its exact sizes." />
        <ul className="grid gap-x-16 gap-y-16 lg:grid-cols-2">
          {layouts.map((l) => {
            const own = APARTMENTS.filter((a) => a.layout.key === l.key);
            const ls = statsOf(own);
            const mean = own.reduce((sum, a) => sum + a.area, 0) / own.length;
            return (
              <li key={l.key} id={l.key} className="flex scroll-mt-28 flex-col justify-end">
                <div style={{ width: `${(l.w / widest) * 100}%` }}>
                  <PlanWithRooms layout={l} area={Math.round(mean * 10) / 10} alt={`${t.name} of about ${l.baseArea} m² with ${list(describe(l))}`} />
                </div>
                <div className="mt-5 border-t-[1.5px] border-lake pt-4">
                  <h3 className="t-h3">
                    {Math.floor(ls.minArea)} to {area(Math.ceil(ls.maxArea))}, from {money(ls.minPrice)}
                  </h3>
                  <p className="mt-2 max-w-[56ch]">
                    With {list(describe(l))}. {plural(own.length, "home")} for sale.
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 lg:w-[calc(50%-32px)]">
          <ScaleBar max={{ w: widest }} />
        </div>
      </section>

      <section aria-labelledby="homes" className="wrap pb-16 md:pb-24 xl:pb-32">
        <SectionHead
          id="homes"
          title={
            <>
              Every <span className="whitespace-nowrap">{t.name.toLowerCase()}</span> for sale
            </>
          }
          text={`${plural(s.count, "home")}, lowest price first.`}
          action={
            <Link href={`/apartments?rooms=${t.rooms}`} className="btn btn-line">
              Filter this list
            </Link>
          }
        />
        <HomesTable homes={homes} caption={`${t.plural} for sale in ${site.name}`} hide={["type"]} />
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          {keep(`${t.plural} in short`)}
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={faq} open={1} />
        </div>
      </section>

      <section aria-labelledby="other" className="wrap pb-16 md:pb-24">
        <h2 id="other" className="t-h2 mb-8">
          Other sizes
        </h2>
        <LinkList
          links={ROOM_TYPES.filter((x) => x.slug !== t.slug).map((x) => {
            const xs = statsOf(byRooms(x.rooms));
            return { href: `/floor-plans/${x.slug}`, title: x.plural, text: `${Math.floor(xs.minArea)} to ${area(Math.ceil(xs.maxArea))}, from ${money(xs.minPrice)}. For ${x.suits}.` };
          })}
        />
      </section>

      <VisitBand title={`See a ${t.name.toLowerCase()} from inside`} text="The show flats in House 1 are open every day. We also send you the plans and prices of the homes you like." context={t.plural} />

      <JsonLd
        data={pageGraph({
          ...meta,
          type: "CollectionPage",
          name: meta.title,
          crumbs: path,
          main: abs(`${meta.path}#list`),
          props: offersOf(homes),
          extra: [itemList(meta.path, `${t.plural} for sale in ${site.name}`, homeItems(homes)), ...layouts.map(planNode), faqPage(faq, meta.path)],
        })}
      />
    </>
  );
}

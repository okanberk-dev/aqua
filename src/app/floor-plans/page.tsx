import Link from "next/link";
import { FaqList } from "@/components/page/FaqList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { PlanImage } from "@/components/plan/PlanImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { APARTMENTS, LAYOUTS, ROOM_TYPES, byRooms, layoutsOf, maxArea, minArea, minPrice, statsOf } from "@/lib/apartments";
import type { QA } from "@/lib/content/purchase";
import { area, money, plural } from "@/lib/format";
import { faqPage, itemList, planNode, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Floor plans: studios to 3-bedroom flats",
  description: `Nine floor plans of ${site.name} in ${site.location.city}, drawn at one scale with furniture: studios and 1 to 3-bedroom flats, ${minArea} to ${maxArea} m², from ${money(minPrice)}.`,
  path: "/floor-plans",
  card: "floor-plans",
};
export const metadata = pageMeta(META);

const FAQ: QA[] = [
  { q: "What does an open-plan kitchen change?", a: "The kitchen becomes part of the living room, so you get one large room in place of two small ones. Six of the nine plans are open, including all three studios. One plan each for one, two and three bedrooms has a kitchen with its own door." },
  { q: "How high are the ceilings?", a: "2.85 m in most homes, and 3.05 m in homes marked “3 m ceilings”." },
  { q: "Can I change the layout?", a: "You can move the partition walls inside the home as far as the building permit allows; the walls that carry the house stay. Our architects check a change for you before you buy." },
  { q: "Which finish can I choose?", a: "Each home has one of three finishes: designer, with fitted furniture in the kitchen and hallway; ready to move in; or shell, with level walls and floors for your own design." },
];

/** width of the row of plans in cm: the two largest plans side by side, and a single plan on phones */
const SPAN = { wide: 2760, phone: 1400 };

export default function FloorPlansPage() {
  const path = crumbs({ label: "Floor plans" });
  return (
    <>
      <PageIntro
        path={path}
        title="Nine plans, drawn at one scale"
        lead={`Studios and 1 to 3-bedroom flats, ${minArea} to ${area(maxArea)}, from ${money(minPrice)}. One metre is the same length on every plan on this page, and the furniture has its real size.`}
      />

      {ROOM_TYPES.map((t) => {
        const s = statsOf(byRooms(t.rooms));
        return (
          <section key={t.slug} aria-labelledby={t.slug} className="wrap">
            <div className="grid gap-x-12 gap-y-8 border-t border-line py-12 md:py-16 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id={t.slug} className="t-h2">
                  {t.plural}
                </h2>
                <p className="mt-4 max-w-[46ch]">{t.intro}</p>
                <p className="mt-4">
                  <span className="t-fig text-[22px]">from {money(s.minPrice)}</span>
                  <br />
                  {plural(s.count, "home")} for sale, {Math.floor(s.minArea)} to {area(Math.ceil(s.maxArea))}
                </p>
                <Link href={`/floor-plans/${t.slug}`} className="btn btn-line mt-6">
                  {t.plural} in detail
                </Link>
              </div>
              <ul className="flex flex-wrap items-end gap-x-[2.6%] gap-y-10 lg:col-span-8">
                {layoutsOf(t.rooms).map((l) => {
                  const ls = statsOf(APARTMENTS.filter((a) => a.layout.key === l.key));
                  return (
                    <li key={l.key} className="w-[calc(var(--w)*100%/var(--span-phone))] md:w-[calc(var(--w)*100%/var(--span-wide))]" style={{ ["--w" as string]: l.w, ["--span-phone" as string]: SPAN.phone, ["--span-wide" as string]: SPAN.wide }}>
                      <Link href={`/floor-plans/${t.slug}#${l.key}`} className="group block">
                        <PlanImage layout={l} alt={`${t.name} of about ${l.baseArea} m²${l.outdoor ? ` with a ${l.outdoor.toLowerCase()}` : ""}`} className="block h-auto w-full" />
                        <span className="mt-3 block border-t-[1.5px] border-lake pt-2 leading-snug">
                          <span className="t-fig block whitespace-nowrap underline decoration-field decoration-[1.5px] underline-offset-[0.24em] group-hover:decoration-lake">
                            {Math.floor(ls.minArea)}–{area(Math.ceil(ls.maxArea))}
                          </span>
                          <span className="t-small whitespace-nowrap text-lake-soft">{plural(ls.count, "home")}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          Before you choose a plan
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ} open={1} />
          <Link href="/journal/how-to-choose-a-layout" className="btn btn-line mt-8">
            Read the guide to layouts
          </Link>
        </div>
      </section>

      <VisitBand title="Walk through a plan at full size" text="Come to the show flats in House 1. Bring the size of your sofa and we will see where it fits." context="Floor plans" />

      <JsonLd
        data={pageGraph({
          ...META,
          type: "CollectionPage",
          name: META.title,
          crumbs: path,
          main: abs("/floor-plans#list"),
          extra: [itemList("/floor-plans", "Types of homes", ROOM_TYPES.map((t) => ({ url: `/floor-plans/${t.slug}`, name: t.plural }))), ...LAYOUTS.map(planNode), faqPage(FAQ, "/floor-plans")],
        })}
      />
    </>
  );
}

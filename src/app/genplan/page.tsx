import Link from "next/link";
import { FaqList } from "@/components/page/FaqList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { COURTYARD, SitePlan, TextColumns } from "@/components/site/SitePlan";
import { HOUSES, HOUSE_INFO, HOUSE_PROGRESS, byHouse, statsOf } from "@/lib/apartments";
import type { QA } from "@/lib/content/purchase";
import { cap, money } from "@/lib/format";
import { ID, faqPage, houseNode, pageGraph, residence } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Site plan: six houses, one courtyard",
  description: `Site plan of ${site.name} in ${site.location.city}: six houses of 9 to 14 floors around a car-free courtyard, built in three stages with keys from Q4 2026 to Q4 2027.`,
  path: "/genplan",
  card: "genplan",
};
export const metadata = pageMeta(META);

const STAGES = [
  { stage: 1, houses: "Houses 1 and 2", keys: "Q4 2026", text: "On the boulevard, next to the sales pavilion. A café, a pharmacy and a grocery shop open on their ground floors." },
  { stage: 2, houses: "Houses 3 and 4", keys: "Q2 2027", text: "Around the sports ground. The kindergarten and a co-working room for residents open together with the houses." },
  { stage: 3, houses: "Houses 5 and 6", keys: "Q4 2027", text: "On the side of the lake, with a square, a bakery and the entrance to the eco-trail. House 6 is the tallest." },
];

const FAQ: QA[] = [
  { q: "Can I drive into the courtyard?", a: "No. Cars go straight into the underground car park, and a lift takes you from there to your floor. The courtyard has only paths, lawns and playgrounds." },
  { q: "Which house is closest to the lake?", a: "House 6. It is also the tallest, with 14 floors, and has a view of Blue Lake from the upper ones." },
  { q: "Is there a kindergarten in the neighbourhood?", a: "Yes, on the ground floor of House 3, for 120 children. It opens together with stage 2, in Q2 2027." },
];

export default function SitePlanPage() {
  const path = crumbs({ label: "Site plan" });
  return (
    <>
      <PageIntro
        path={path}
        title="Six houses around one courtyard"
        lead={`${site.name} has six houses of 9 to 14 floors, built in three stages. Cars go underground, so between the houses there are only paths, lawns, playgrounds and a sports ground. Choose a house to see its homes.`}
      />
      <SitePlan preload />
      <TextColumns items={COURTYARD} as="h2" className="wrap mt-12 md:mt-16" />

      <section aria-labelledby="stages" className="wrap section">
        <SectionHead id="stages" title="Three stages in one year" text="Two houses at a time, finished together with their part of the courtyard." />
        <ol className="grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {STAGES.map((s) => (
            <li key={s.stage} className="border-t-[3px] border-lake pt-5">
              <p className="t-fig text-[22px]">{s.keys}</p>
              <h3 className="t-h3 mt-4">
                Stage {s.stage}, {s.houses}
              </h3>
              <p className="mt-2 max-w-[44ch]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="houses" className="wrap pb-16 md:pb-24 xl:pb-32">
        <SectionHead id="houses" title="The houses side by side" />
        <table className="table">
          <caption className="sr-only">The six houses with floors, keys, building progress, homes for sale and lowest price</caption>
          <thead>
            <tr>
              <th scope="col">House</th>
              <th scope="col" className="n max-sm:hidden">
                Floors
              </th>
              <th scope="col" className="max-lg:hidden lg:!pl-8">
                Facade
              </th>
              <th scope="col" className="max-md:hidden">
                Ground floor
              </th>
              <th scope="col" className="n max-md:hidden">
                Built
              </th>
              <th scope="col" className="n max-sm:hidden">
                Keys
              </th>
              <th scope="col" className="n">
                Homes
              </th>
              <th scope="col" className="n">
                From
              </th>
            </tr>
          </thead>
          <tbody>
            {HOUSES.map((h) => {
              const s = statsOf(byHouse(h.id));
              const info = HOUSE_INFO[h.id];
              return (
                <tr key={h.id} className="relative hover:bg-mist">
                  <th scope="row">
                    <Link href={`/houses/${h.id}`} className="link after:absolute after:inset-0 after:content-['']">
                      House {h.id}
                    </Link>
                    <span className="t-small mt-1 block font-normal text-lake-soft sm:hidden">
                      {h.floors} floors, {h.keys}
                    </span>
                  </th>
                  <td className="n max-sm:hidden">{h.floors}</td>
                  <td className="max-lg:hidden lg:!pl-8">{cap(info.facade)}</td>
                  <td className="max-md:hidden">{cap(info.ground)}</td>
                  <td className="n max-md:hidden">{HOUSE_PROGRESS[h.id]}%</td>
                  <td className="n max-sm:hidden">{h.keys}</td>
                  <td className="n">{s.count}</td>
                  <td className="n">{money(s.minPrice)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          About the courtyard
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ} open={1} />
        </div>
      </section>

      <VisitBand title="See the whole neighbourhood on a table" text="A 1:200 model stands in our showroom on Park Lane. We walk you through all six houses there, or on site." context="Site plan" />

      <JsonLd data={pageGraph({ ...META, name: META.title, crumbs: path, main: ID.residence, extra: [residence(), ...HOUSES.map(houseNode), faqPage(FAQ, "/genplan")] })} />
    </>
  );
}

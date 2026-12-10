import Link from "next/link";
import { HOUSES, HOUSE_INFO, HOUSE_PROGRESS, byHouse, statsOf } from "@/lib/apartments";
import { money } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { houseNode, residence } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { CtaBlock } from "@/components/page/CtaBlock";
import { Genplan } from "@/components/home/Genplan";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/ui/Icons";

export const metadata = pageMeta({
  title: "General plan: six houses around a car-free courtyard",
  description: `The general plan of ${site.name}: ${HOUSES.length} houses of 9–14 floors in three stages, keys from Q4 2026. See what is on sale in each house.`,
  path: "/genplan",
});

const STAGES = [
  { n: 1, houses: ["1", "2"], keys: "Q4 2026", text: "The boulevard side with the sales pavilion, a café and the grocery store." },
  { n: 2, houses: ["3", "4"], keys: "Q2 2027", text: "Around the sports ground, with the kindergarten and a co-working space." },
  { n: 3, houses: ["5", "6"], keys: "Q4 2027", text: "The lake side: the tallest houses, the square and the eco-trail entrance." },
];

export default function GenplanPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "General plan" }]}
        title="General plan"
        lead={`${site.name} consists of ${HOUSES.length} houses of 9 to 14 floors, built in three stages around a car-free courtyard with a sports ground. Cars park underground; above ground there are only paths, playgrounds and gardens. Keys are handed over from Q4 2026 to Q4 2027.`}
      />

      <Genplan heading={false} />

      <section className="wrap pb-20 md:pb-28" aria-labelledby="stages">
        <SectionHead id="stages" title="Three stages" text="Each stage is two houses with its own courtyard section, completed together." />
        <ol className="grid-12 gap-y-2">
          {STAGES.map((st, i) => (
            <Reveal as="li" key={st.n} delay={i * 90} className="col-span-4 flex min-h-[220px] flex-col justify-between rounded-sm bg-surface-2 p-5 md:col-span-4 xl:p-6">
              <div className="flex items-baseline justify-between">
                <span className="t-label">Stage {st.n}</span>
                <span className="t-ui">Keys {st.keys}</span>
              </div>
              <div>
                <p className="t-h2">Houses {st.houses.join(" & ")}</p>
                <p className="t-body mt-3">{st.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="houses">
        <SectionHead id="houses" title="Houses" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="t-label border-b border-ash-12">
                {["House", "Floors", "Stage", "Keys", "Built", "On sale", "Price from", ""].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOUSES.map((h) => {
                const s = statsOf(byHouse(h.id));
                return (
                  <tr key={h.id} className="group border-b border-ash-12 text-[13px] xl:text-[15px]">
                    <th scope="row" className="py-5 pr-4 font-normal">
                      <Link href={`/houses/${h.id}`} className="t-ui hover:opacity-60">
                        House {h.id}
                      </Link>
                    </th>
                    <td className="pr-4">{h.floors}</td>
                    <td className="pr-4">{HOUSE_INFO[h.id].stage}</td>
                    <td className="pr-4">{h.keys}</td>
                    <td className="pr-4">
                      <span className="flex items-center gap-2">
                        <span className="h-1 w-16 overflow-hidden rounded-full bg-ash-12">
                          <span className="block h-full bg-teal" style={{ width: `${HOUSE_PROGRESS[h.id]}%` }} />
                        </span>
                        {HOUSE_PROGRESS[h.id]}%
                      </span>
                    </td>
                    <td className="pr-4">{s.count}</td>
                    <td className="pr-4">{money(s.minPrice)}</td>
                    <td className="text-right">
                      <Link href={`/houses/${h.id}`} aria-label={`House ${h.id} details`} className="btn btn-line btn-icon !h-9 !w-9 group-hover:bg-ink group-hover:text-white">
                        <IconArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBlock title="See the neighbourhood in 1:200" text="The model of the whole neighbourhood is in our showroom on Park Lane. Book a visit and we will walk you through all six houses." context="General plan" button="Book a visit" />

      <JsonLd data={[residence(), ...HOUSES.map((h) => houseNode(h, byHouse(h.id).length))]} />
    </>
  );
}

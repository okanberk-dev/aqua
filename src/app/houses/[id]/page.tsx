import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Facade } from "@/components/facade/Facade";
import { LeadButton } from "@/components/forms/LeadProvider";
import { HomesTable } from "@/components/homes/HomesTable";
import { Facts } from "@/components/page/Facts";
import { crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { SitePlan } from "@/components/site/SitePlan";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HOUSES, HOUSE_INFO, HOUSE_PROGRESS, ROOM_TYPES, byHouse, getHouse, statsOf, type House } from "@/lib/apartments";
import { area, money, plural } from "@/lib/format";
import { ID, homeItems, houseNode, itemList, offersOf, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return HOUSES.map((h) => ({ id: h.id }));
}

const metaOf = (h: House) => {
  const s = statsOf(byHouse(h.id));
  return {
    title: `House ${h.id}: ${s.count} homes, keys ${h.keys}`,
    description: `House ${h.id} of ${site.name} in ${site.location.city}: ${h.floors} floors, ${HOUSE_INFO[h.id].facade}. ${s.count} homes for sale, ${money(s.minPrice)} to ${money(s.maxPrice)}, keys ${h.keys}.`,
    path: `/houses/${h.id}`,
    card: `house-${h.id}`,
  };
};

export async function generateMetadata({ params }: PageProps<"/houses/[id]">): Promise<Metadata> {
  const h = getHouse((await params).id);
  return h ? pageMeta(metaOf(h)) : { title: "There is no such house" };
}

export default async function HousePage({ params }: PageProps<"/houses/[id]">) {
  const h = getHouse((await params).id);
  if (!h) notFound();
  const homes = byHouse(h.id).sort((a, b) => a.price - b.price);
  const s = statsOf(homes);
  const info = HOUSE_INFO[h.id];
  const done = HOUSE_PROGRESS[h.id];
  const i = HOUSES.findIndex((x) => x.id === h.id);
  const prev = HOUSES[i - 1];
  const next = HOUSES[i + 1];
  const mix = ROOM_TYPES.map((t) => ({ t, s: statsOf(homes.filter((a) => a.rooms === t.rooms)) })).filter((x) => x.s.count);
  const path = crumbs({ href: "/genplan", label: "Site plan" }, { label: `House ${h.id}` });
  const meta = metaOf(h);

  return (
    <>
      <header className="on-dusk bg-dusk">
        <div className="wrap grid items-end gap-x-16 gap-y-10 pt-5 md:pt-7 lg:grid-cols-2 xl:gap-x-24">
          <div className="lg:pb-16">
            <Breadcrumbs items={path} />
            <h1 className="t-display mt-8 md:mt-16">House {h.id}</h1>
            <p data-answer className="t-lead mt-5 max-w-[52ch]">
              {h.floors} floors of {info.facade}, in stage {info.stage} of {site.name}. {plural(s.count, "home")} are for sale, from {money(s.minPrice)} to {money(s.maxPrice)}, with keys in {h.keys}. The drawing shows it at dusk: every lit window is one of them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#homes" className="btn btn-solid">
                See the {plural(s.count, "home")}
              </a>
              <LeadButton kind="visit" context={`House ${h.id}`} className="btn btn-line">
                Book a visit
              </LeadButton>
            </div>
          </div>
          <Facade house={h} lit={homes} numbered className="mx-auto max-h-[720px] w-full max-w-[520px]" />
        </div>
      </header>

      <section aria-labelledby="about-house" className="wrap grid gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-2 xl:gap-x-24">
        <div>
          <h2 id="about-house" className="t-h2 mb-6">
            About the house
          </h2>
          <Facts
            items={[
              ["Built", `${done}%`],
              ["Keys", h.keys],
              ["Ground floor", info.ground],
              ["Looks onto", info.view],
              ["Parking", "Underground, by lift"],
            ]}
          />
          <Link href="/progress" className="link mt-4 inline-flex min-h-11 items-center">
            Building reports
          </Link>
        </div>
        <div>
          <h2 className="t-h2 mb-6">What is for sale</h2>
          <table className="table">
            <caption className="sr-only">Homes for sale in House {h.id} by type</caption>
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col" className="n">
                  Homes
                </th>
                <th scope="col" className="n max-sm:hidden">
                  Area
                </th>
                <th scope="col" className="n">
                  From
                </th>
              </tr>
            </thead>
            <tbody>
              {mix.map(({ t, s: ts }) => (
                <tr key={t.slug}>
                  <th scope="row">
                    <Link href={`/floor-plans/${t.slug}`} className="link">
                      {t.plural}
                    </Link>
                  </th>
                  <td className="n">{ts.count}</td>
                  <td className="n max-sm:hidden">
                    {Math.floor(ts.minArea) === Math.ceil(ts.maxArea) - 1 ? area(Math.round(ts.minArea)) : `${Math.floor(ts.minArea)}–${area(Math.ceil(ts.maxArea))}`}
                  </td>
                  <td className="n">{money(ts.minPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="homes" className="wrap scroll-mt-24 pb-16 md:pb-24">
        <SectionHead
          id="homes"
          title={`${plural(s.count, "home")} in House ${h.id}`}
          text="Lowest price first."
          action={
            <Link href={`/apartments?house=${h.id}`} className="btn btn-line">
              Show with floor plans
            </Link>
          }
        />
        <HomesTable homes={homes} caption={`Homes for sale in House ${h.id}`} hide={["house", "keys"]} />
      </section>

      <section aria-labelledby="where">
        <div className="wrap">
          <SectionHead id="where" title="Where it stands" text="House 6 is nearest to the lake, Houses 1 and 2 are on the boulevard." />
        </div>
        <SitePlan current={h.id} />
      </section>

      <nav aria-label="Other houses" className="wrap flex flex-wrap items-center justify-between gap-4 py-10">
        {prev ? (
          <Link href={`/houses/${prev.id}`} className="btn btn-line">
            House {prev.id}
          </Link>
        ) : (
          <span />
        )}
        <Link href="/genplan" className="link inline-flex min-h-11 items-center">
          All six houses
        </Link>
        {next ? (
          <Link href={`/houses/${next.id}`} className="btn btn-line">
            House {next.id}
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <VisitBand title={`Walk around House ${h.id}`} text={`We show you the house, the courtyard and a show flat of the type you are looking for. It takes about 40 minutes.`} context={`House ${h.id}`} />

      <JsonLd
        data={pageGraph({
          ...meta,
          type: "CollectionPage",
          name: meta.title,
          crumbs: path,
          main: ID.house(h.id),
          props: offersOf(homes),
          extra: [houseNode(h), itemList(meta.path, `Homes for sale in House ${h.id}`, homeItems(homes))],
        })}
      />
    </>
  );
}

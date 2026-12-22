import { HomesTable } from "@/components/homes/HomesTable";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { IconDownload } from "@/components/ui/Icons";
import { APARTMENTS, ROOM_TYPES, byRooms, maxPrice, minPrice, statsOf } from "@/lib/apartments";
import { area, money, plural } from "@/lib/format";
import { offersOf, pageGraph, priceDataset } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: `Price list: all ${APARTMENTS.length} homes`,
  description: `Prices of all ${APARTMENTS.length} homes for sale in ${site.name}, ${site.location.city}: ${money(minPrice)} to ${money(maxPrice)}, with area, floor, house, finish, keys and price per m². Also as a CSV file.`,
  path: "/prices",
  card: "prices",
};
export const metadata = pageMeta(META);

export default function PricesPage() {
  const path = crumbs({ href: "/apartments", label: "Homes" }, { label: "Price list" });
  const types = ROOM_TYPES.map((t) => ({ t, homes: byRooms(t.rooms).sort((a, b) => a.price - b.price), s: statsOf(byRooms(t.rooms)) }));
  return (
    <>
      <PageIntro
        path={path}
        title="Price list"
        lead={`All ${APARTMENTS.length} homes for sale, from ${money(minPrice)} to ${money(maxPrice)}. The price is the same whichever way you pay, and a free reservation holds it for 3 days.`}
        updated
      />

      <section aria-labelledby="types" className="wrap pb-16 md:pb-24">
        <h2 id="types" className="sr-only">
          Prices by type
        </h2>
        <table className="table">
          <caption className="sr-only">Lowest and highest price of each type</caption>
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col" className="n">
                Homes
              </th>
              <th scope="col" className="n max-md:hidden">
                Area
              </th>
              <th scope="col" className="n max-md:hidden">
                Lowest per m²
              </th>
              <th scope="col" className="n max-sm:!pr-0">
                From
              </th>
              <th scope="col" className="n max-sm:hidden">
                To
              </th>
            </tr>
          </thead>
          <tbody>
            {types.map(({ t, s }) => (
              <tr key={t.slug}>
                <th scope="row">
                  <a href={`#${t.slug}`} className="link">
                    {t.plural}
                  </a>
                </th>
                <td className="n">{s.count}</td>
                <td className="n max-md:hidden">
                  {Math.floor(s.minArea)}–{area(Math.ceil(s.maxArea))}
                </td>
                <td className="n max-md:hidden">{money(s.minPpm)}</td>
                <td className="n max-sm:!pr-0">{money(s.minPrice)}</td>
                <td className="n max-sm:hidden">{money(s.maxPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a href="/prices.csv" download className="btn btn-line mt-8">
          <IconDownload size={20} />
          Download as a spreadsheet (CSV)
        </a>
      </section>

      {types.map(({ t, homes, s }) => (
        <section key={t.slug} aria-labelledby={t.slug} className="wrap pb-16 md:pb-24">
          <h2 id={t.slug} className="t-h2 mb-6 scroll-mt-28 md:mb-8">
            {t.plural}, {plural(s.count, "home")}
          </h2>
          <HomesTable homes={homes} caption={`${t.plural} for sale, lowest price first`} hide={["type"]} />
        </section>
      ))}

      <VisitBand title="Found a price that fits?" text="Tell us the number of the home. We reserve it for 3 days free of charge and show it to you." />

      <JsonLd data={pageGraph({ ...META, type: "CollectionPage", name: META.title, crumbs: path, main: abs("/prices#dataset"), props: offersOf(APARTMENTS), extra: [priceDataset()] })} />
    </>
  );
}

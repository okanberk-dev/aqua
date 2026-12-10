import Link from "next/link";
import { Catalog } from "@/components/apartments/Catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Squiggle } from "@/components/ui/Doodles";
import { JsonLd } from "@/components/seo/JsonLd";
import { APARTMENTS, ROOM_TYPES, byRooms, maxArea, maxPrice, minArea, minPrice, statsOf } from "@/lib/apartments";
import { money } from "@/lib/format";
import { residence } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: `Apartments for sale – ${APARTMENTS.length} available`,
  description: `${APARTMENTS.length} apartments for sale in ${site.name}, ${site.location.city}: studios to 3-bedroom flats, ${minArea}–${maxArea} m², ${money(minPrice)}–${money(maxPrice)}. Filter by floor, area, price and view.`,
  path: "/apartments",
});

export default function ApartmentsPage() {
  return (
    <div className="wrap pb-24 pt-4 xl:pb-32">
      <Breadcrumbs items={[{ href: "/", label: "Main" }, { label: "Apartments" }]} />
      <div className="grid-12 mb-8 mt-6 gap-y-6 md:mb-12 xl:mt-8">
        <h1 className="t-h1 relative col-span-4 w-fit md:col-span-7">
          Apartment choosing
          <Squiggle className="absolute -bottom-3 left-[52%] h-4 w-[48%]" delay={500} />
        </h1>
        <div className="col-span-4 self-end md:col-span-5 xl:col-span-4 xl:col-start-9">
          <p className="t-body">
            {APARTMENTS.length} apartments are on sale in {site.name}, from {minArea} m² studios to {maxArea} m² 3-bedroom flats, priced {money(minPrice)}–{money(maxPrice)}.
          </p>
          <ul className="mt-4 flex flex-wrap gap-1">
            {ROOM_TYPES.map((t) => (
              <li key={t.slug}>
                <Link href={`/floor-plans/${t.slug}`} className="chip hover:bg-ink hover:text-white">
                  {t.plural} · {statsOf(byRooms(t.rooms)).count}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Catalog />
      <JsonLd data={residence()} />
    </div>
  );
}

import { Catalog } from "@/components/homes/Catalog";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { APARTMENTS, maxArea, maxPrice, minArea, minPrice } from "@/lib/apartments";
import { area, money } from "@/lib/format";
import { homeItems, itemList, offersOf, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: `${APARTMENTS.length} flats and studios for sale`,
  description: `Homes for sale by Blue Lake in ${site.location.city}: studios to 3-bedroom flats, ${minArea} to ${maxArea} m², ${money(minPrice)} to ${money(maxPrice)}. Filter by size, price, floor, house and keys.`,
  path: "/apartments",
  card: "apartments",
};
export const metadata = pageMeta(META);

export default function HomesPage() {
  const path = crumbs({ label: "Homes" });
  return (
    <>
      <PageIntro
        path={path}
        title={`${APARTMENTS.length} homes for sale`}
        lead={`Studios to 3-bedroom flats, ${minArea} to ${area(maxArea)}, from ${money(minPrice)} to ${money(maxPrice)}. All plans are drawn at one scale, so a larger home looks larger.`}
      />
      <div className="wrap pb-20 md:pb-32">
        <Catalog />
      </div>
      <VisitBand title="Cannot decide between two?" text="Tell us what matters to you and we will show you the right show flats, on site or on a video call." />
      <JsonLd
        data={pageGraph({
          ...META,
          type: "CollectionPage",
          name: META.title,
          crumbs: path,
          main: abs("/apartments#list"),
          props: offersOf(APARTMENTS),
          extra: [itemList("/apartments", `Homes for sale in ${site.name}`, homeItems(APARTMENTS))],
        })}
      />
    </>
  );
}

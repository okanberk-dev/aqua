import Image from "next/image";
import streets from "@/assets/photos/streets.jpg";
import { Scene } from "@/components/facade/Scene";
import { AreaMap } from "@/components/location/AreaMap";
import { TravelBars } from "@/components/location/TravelBars";
import { WalkingAxis } from "@/components/location/Walk";
import { FaqList } from "@/components/page/FaqList";
import { LinkList } from "@/components/page/LinkList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import type { QA } from "@/lib/content/purchase";
import { ID, faqPage, pageGraph, residence } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: `Location: ${site.location.district}, ${site.location.city}`,
  description: `Where ${site.name} is: 9 minutes on foot to Blue Lake, 2 to the shop and the bus, 15 to the train into the city centre. Map, schools, shops and parks.`,
  path: "/location",
  card: "location",
};
export const metadata = pageMeta(META);

const FAQ: QA[] = [
  { q: `How far is ${site.name} from the city centre?`, a: "15 minutes by train, about 20 by car, 25 by bus and 30 by bicycle. The train station is a 15-minute walk away." },
  { q: "How far is the lake?", a: "The Blue Lake promenade and the beach are 9 minutes on foot from the courtyard." },
  { q: "Which schools are nearby?", a: "School No. 5 is 7 minutes away on foot and the Lyceum of Arts 12 minutes. The kindergarten Sunny, for 120 children, is inside the neighbourhood." },
  { q: "Is it quiet?", a: "The houses stand back from the Coastal Highway behind a strip of park, and no cars drive through the courtyard. Triple glazing keeps the rest outside." },
];

export default function LocationPage() {
  const path = crumbs({ label: "Location" });
  return (
    <>
      <PageIntro
        path={path}
        title="Between the town and the water"
        lead={`${site.name} stands at ${site.location.streetAddress} in ${site.location.city}. The Blue Lake promenade is 9 minutes away on foot, a shop and the bus 2 minutes, and the train that takes you to the city centre in a quarter of an hour is 15 minutes away.`}
      />
      <Scene name="lake" eager alt="Drawing of Blue Lake at dusk with a sailing boat; Houses 5 and 6 stand on the shore with their lights on" className="h-[clamp(240px,32vw,560px)] w-full bg-dusk object-cover" />

      <section aria-labelledby="walk" className="wrap section">
        <SectionHead id="walk" title="What you reach on foot" text="In the order in which you would pass it, from the main entrance of the courtyard." />
        <WalkingAxis />
      </section>

      <section aria-labelledby="map" className="wrap pb-16 md:pb-24 xl:pb-32">
        <SectionHead id="map" title="Map of the area" text="Within a 15-minute walk there are 12 hectares of parks and meadows, and a 6 km boardwalk that starts at the lake." />
        <AreaMap />
      </section>

      <section aria-labelledby="travel" className="bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="travel" className="t-h2">
              Into the city centre
            </h2>
            <p className="t-lead mt-4 max-w-[40ch]">The train station is a 15-minute walk away, and the bus from the courtyard stops there too.</p>
          </div>
          <div className="lg:col-span-7">
            <TravelBars />
          </div>
        </div>
      </section>

      <section aria-labelledby="visit" className="wrap section grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-center">
        <Image src={streets} alt="A paved boulevard with young trees, benches and cyclists" sizes="(min-width: 1024px) 152vw, 262vw" placeholder="blur" className="aspect-[3/2] w-full object-cover object-[74%_50%] lg:col-span-7" />
        <div className="lg:col-span-5">
          <h2 id="visit" className="t-h2">
            How to find us
          </h2>
          <address className="t-lead mt-4 not-italic">
            {site.location.streetAddress}, {site.location.district}
            <br />
            {site.location.city} {site.location.postalCode}
          </address>
          <p className="mt-4 max-w-[44ch]">The sales pavilion is next to House 1, at the start of the boulevard. It is open {site.hours.label.toLowerCase()}, and visitors park for free.</p>
          <a href={site.phone.href} className="btn btn-line mt-6">
            Call {site.phone.display}
          </a>
        </div>
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          About the area
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ} open={1} />
        </div>
      </section>

      <section aria-label="Read more" className="wrap pb-16 md:pb-24">
        <LinkList
          links={[
            { href: "/journal/blue-lake-neighbourhood-guide", title: "Living at Blue Lake", text: "The lake, the eco-trail and everyday life, in one guide." },
            { href: "/genplan", title: "Site plan", text: "Six houses, the courtyard and what is on each ground floor." },
            { href: "/apartments", title: "Homes for sale", text: "Filter by size, floor, price and house." },
          ]}
        />
      </section>

      <VisitBand title="Walk to the lake with us" text="We show you the show flats and the courtyard, then the path to the water. It takes about 40 minutes." context="Location" />

      <JsonLd data={pageGraph({ ...META, name: META.title, crumbs: path, main: ID.residence, extra: [residence(), faqPage(FAQ, "/location")] })} />
    </>
  );
}

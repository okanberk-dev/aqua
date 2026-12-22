import Image from "next/image";
import Link from "next/link";
import balcony from "@/assets/photos/balcony.jpg";
import { Elevation } from "@/components/facade/Elevation";
import { Hero } from "@/components/home/Hero";
import { TravelBars } from "@/components/location/TravelBars";
import { WalkingAxis } from "@/components/location/Walk";
import { FaqList } from "@/components/page/FaqList";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { TypeRow } from "@/components/plan/TypeRow";
import { BuildRow } from "@/components/progress/BuildRow";
import { MonthlyCosts } from "@/components/purchase/MonthlyCosts";
import { JsonLd } from "@/components/seo/JsonLd";
import { COURTYARD, SitePlan, TextColumns } from "@/components/site/SitePlan";
import { APARTMENTS, FINISH, HOUSES, maxPrice, minPrice } from "@/lib/apartments";
import { HOME_FAQ } from "@/lib/content/faq";
import { money } from "@/lib/format";
import { ID, offersOf, pageGraph, residence } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const TITLE = `New flats by Blue Lake in ${site.location.city} | ${site.name}`;
const DESCRIPTION = `${APARTMENTS.length} studios and 1 to 3-bedroom flats by Blue Lake in ${site.location.city}, ${money(minPrice)} to ${money(maxPrice)}. Car-free courtyard, nine minutes to the water, first keys Q4 2026.`;

export const metadata = { ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/", card: "home" }), title: { absolute: TITLE } };

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-labelledby="lights" className="on-dusk overflow-hidden bg-dusk pt-16 md:pt-24">
        <div className="wrap mb-8 grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
          <h2 id="lights" className="t-h2 lg:col-span-7">
            {APARTMENTS.length} lights are on. Each one is a home for&nbsp;sale.
          </h2>
          <p className="t-lead max-w-[56ch] lg:col-span-5">All six houses at dusk, drawn floor by floor from the lake to the boulevard. Choose a size or a budget and see which lights stay on.</p>
        </div>
        <Elevation />
      </section>

      <section aria-labelledby="site-plan" className="pt-16 md:pt-24 xl:pt-32">
        <div className="wrap">
          <SectionHead
            id="site-plan"
            title="Six houses, one courtyard without cars"
            text="The houses stand around a sports ground and lawns, and the boulevard runs past the shops. Choose a house to see its homes."
            action={
              <Link href="/genplan" className="btn btn-line">
                Open the site plan
              </Link>
            }
          />
        </div>
        <SitePlan />
        <TextColumns items={COURTYARD} className="wrap mt-12 md:mt-16" />
      </section>

      <section aria-labelledby="plans" className="wrap section">
        <SectionHead
          id="plans"
          title="Four sizes, drawn at one scale"
          text="The same metre on every plan, so you can see how much more room the next size gives you."
          action={
            <Link href="/floor-plans" className="btn btn-line">
              All nine plans
            </Link>
          }
        />
        <TypeRow />
      </section>

      <section aria-labelledby="finish" className="bg-mist">
        <Image src={balcony} alt="A furnished balcony with a sofa, a tea table and plants at sunset" sizes="100vw" placeholder="blur" className="h-[clamp(260px,42vw,680px)] w-full object-cover object-[60%_60%]" />
        <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="finish" className="t-h2 max-w-[16ch]">
              Move in at once, or start from level walls
            </h2>
            <p className="t-lead mt-4 max-w-[46ch]">Every home has one of three finishes. The walls between homes are thick, the glazing is triple and the ceilings are 2.85 or 3.05 metres high.</p>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {Object.values(FINISH).map((x) => (
              <div key={x.name} className="border-t border-field/50 py-5">
                <dt className="t-h3">{x.name}</dt>
                <dd className="mt-1.5 max-w-[56ch]">{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="walk" className="wrap section">
        <SectionHead
          id="walk"
          title="Fifteen minutes on foot, in order"
          text="Everything you need on a weekday comes first, and the lake is nine minutes away."
          action={
            <Link href="/location" className="btn btn-line">
              Map and places
            </Link>
          }
        />
        <WalkingAxis />
        <div className="mt-16 grid gap-x-12 gap-y-8 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="t-h2">Into town</h3>
            <p className="t-lead mt-4 max-w-[40ch]">The train is the quickest way to the city centre. It runs every 10 minutes at peak time.</p>
          </div>
          <div className="lg:col-span-7">
            <TravelBars notes={false} />
          </div>
        </div>
      </section>

      <section aria-labelledby="progress" className="wrap pb-16 md:pb-24 xl:pb-32">
        <SectionHead
          id="progress"
          title="How far each house has come"
          text={`The drawing is filled up to the share of the work that is done. The keys for Houses 1 and 2 are due in ${HOUSES[0].keys}.`}
          action={
            <Link href="/progress" className="btn btn-line">
              Reports and dates
            </Link>
          }
        />
        <BuildRow />
      </section>

      <section aria-labelledby="costs" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="costs" className="t-h2">
            What it costs a month
          </h2>
          <p className="t-lead mt-4 max-w-[40ch]">With a mortgage from one of eight partner banks. You can also pay in instalments without interest, or trade in the home you own.</p>
          <Link href="/purchase" className="btn btn-line mt-8">
            Compare the ways to pay
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <MonthlyCosts />
        </div>
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="questions" className="t-h2">
            What buyers ask first
          </h2>
          <Link href="/faq" className="btn btn-line mt-8">
            All questions
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={HOME_FAQ} open={1} />
        </div>
      </section>

      <VisitBand />
      <JsonLd data={pageGraph({ path: "/", name: TITLE, description: DESCRIPTION, card: "home", main: ID.residence, props: offersOf(APARTMENTS), extra: [residence()] })} />
    </>
  );
}

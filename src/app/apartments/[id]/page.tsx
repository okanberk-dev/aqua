import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Facade } from "@/components/facade/Facade";
import { LeadButton } from "@/components/forms/LeadProvider";
import { HomeList } from "@/components/homes/HomeCard";
import { CompareButton, SaveButton, ShareButton } from "@/components/homes/actions";
import { Facts } from "@/components/page/Facts";
import { crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { PlanWithRooms, RoomTable } from "@/components/plan/PlanWithRooms";
import { ScaleBar } from "@/components/plan/ScaleBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconDownload } from "@/components/ui/Icons";
import { APARTMENTS, FINISH, HOUSE_INFO, byHouse, getApartment, getHouse, monthsToKeys, mortgageFrom, nameOf, pricePerM2, roomTypeOf, similarTo, titleOf, typeOf, type Apartment } from "@/lib/apartments";
import { cap, money, monthlyPayment, plural, sqft } from "@/lib/format";
import { PLANS, bathroomsOf } from "@/lib/plans";
import { ID, homeNode, offerOf, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return APARTMENTS.map((a) => ({ id: String(a.id) }));
}

const metaOf = (a: Apartment) => ({
  title: `${titleOf(a)}, ${money(a.price)}, House ${a.house}`,
  description: `${nameOf(a)} in ${site.name}, ${site.location.city}: a ${typeOf(a).toLowerCase()} of ${a.area} m² on floor ${a.floor} of ${a.floors}, keys ${a.keys}. ${money(a.price)}, or from ${money(mortgageFrom(a.price))} a month.`,
  path: `/apartments/${a.id}`,
  card: `home-${a.id}`,
});

export async function generateMetadata({ params }: PageProps<"/apartments/[id]">): Promise<Metadata> {
  const a = getApartment(Number((await params).id));
  return a ? pageMeta(metaOf(a)) : { title: "This home is not on the list" };
}

const outdoorOf = (a: Apartment) => ["Terrace", "Balcony", "Loggia"].filter((x) => (a.features as string[]).includes(x)).join(" and ").toLowerCase();

/** a sum a month; on the narrowest phones the words go under the figure */
const Monthly = ({ sum }: { sum: number }) => (
  <>
    {money(sum)} <span className="max-[360px]:block">a month</span>
  </>
);

export default async function HomePage({ params }: PageProps<"/apartments/[id]">) {
  const a = getApartment(Number((await params).id));
  if (!a) notFound();

  const house = getHouse(a.house)!;
  const info = HOUSE_INFO[a.house];
  const type = roomTypeOf(a.rooms);
  const baths = bathroomsOf(PLANS[a.layout.key]);
  const outdoor = outdoorOf(a);
  const context = `${nameOf(a)}, ${titleOf(a)}, ${money(a.price)}`;
  const similar = similarTo(a, 3);
  const months = monthsToKeys(a.keys);
  const path = crumbs({ href: "/apartments", label: "Homes" }, { href: `/floor-plans/${type.slug}`, label: type.plural }, { label: nameOf(a) });
  const meta = metaOf(a);

  const facts: [string, string][] = [
    ["Floor", `${a.floor} of ${a.floors}`],
    ["Keys", a.keys],
    ["Finish", FINISH[a.finish].name],
    ["Ceilings", `${a.ceiling.toFixed(2)} m`],
    ["Kitchen", a.openPlan ? "Open to the living room" : "Separate room"],
    ["Bathrooms", baths.toilets ? `${baths.full} and a separate toilet` : String(baths.full)],
    ["Outdoor space", outdoor ? cap(outdoor) : "None"],
    ["Daylight", a.sides === "three-sided" ? "From three sides" : a.sides === "corner" ? "From two sides" : "From one side"],
  ];

  return (
    <>
      <div className="wrap pb-16 pt-5 md:pb-24 md:pt-7">
        <Breadcrumbs items={path} />
        <div className="mt-7 flex flex-col gap-x-16 gap-y-8 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] xl:gap-x-24">
          {/* the plan, as large as the page allows */}
          <div className="order-2 lg:order-1 lg:row-span-2">
            <div className="mx-auto" style={{ maxWidth: `min(100%, calc(78svh * ${a.layout.w / a.layout.h}))` }}>
              <PlanWithRooms layout={a.layout} area={a.area} alt={`Floor plan of ${nameOf(a).toLowerCase()} with furniture: ${titleOf(a)}`} />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                <div className="min-w-[200px] flex-1">
                  <ScaleBar max={a.layout} text="2 metres" />
                </div>
                <a href={`/plans/${a.layout.key}.svg`} download={`aqua-home-${a.id}.svg`} className="link inline-flex min-h-11 items-center gap-2">
                  <IconDownload size={20} />
                  Download the plan
                </a>
              </div>
            </div>
          </div>

          {/* what it is and what it costs */}
          <div className="contents lg:sticky lg:top-28 lg:order-2 lg:block lg:self-start">
            <div className="order-1">
              <h1 className="t-h2 !text-[clamp(32px,3.2vw,46px)]">
                <span className="whitespace-nowrap">{typeOf(a)},</span> <span className="whitespace-nowrap">{a.area} m²</span>
              </h1>
              <p className="mt-3">
                {nameOf(a)} in{" "}
                <Link href={`/houses/${a.house}`} className="link">
                  House {a.house}
                </Link>
                , floor {a.floor} of {a.floors}. That is {sqft(a.area)}.
              </p>
              <p className="t-fig mt-6 text-[40px] leading-none">
                {money(a.price)}
                {a.oldPrice && (
                  <s className="ml-3 font-sans text-[20px] font-normal text-lake-soft">
                    <span className="sr-only">was </span>
                    {money(a.oldPrice)}
                  </s>
                )}
              </p>
              <p data-answer className="mt-3 text-lake-soft">
                {money(pricePerM2(a))} per m², or from {money(mortgageFrom(a.price))} a month with a 15% deposit at 3% over 30 years.
              </p>
            </div>
            <div className="order-3 lg:mt-7">
              <div className="flex flex-col gap-2.5">
                <LeadButton kind="booking" context={context} className="btn btn-solid">
                  Reserve for 3 days
                </LeadButton>
                <LeadButton kind="visit" context={context} className="btn btn-line">
                  Book a visit
                </LeadButton>
              </div>
              <p className="t-small mt-3 text-lake-soft">The reservation is free and holds the price.</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                <SaveButton id={a.id} label />
                <CompareButton id={a.id} label />
                <ShareButton title={`${titleOf(a)}, ${site.name}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="facts" className="wrap grid gap-x-16 gap-y-12 pb-16 md:pb-24 lg:grid-cols-2 xl:gap-x-24">
        <div>
          <h2 id="facts" className="t-h2 mb-6">
            About this home
          </h2>
          <Facts items={facts} />
          <p className="mt-6 max-w-[60ch]">{FINISH[a.finish].text}</p>
          {a.features.includes("Parking space available") && <p className="mt-3 max-w-[60ch]">You can buy a parking space under the house together with this home.</p>}
          {a.features.includes("Courtyard view") && <p className="mt-3 max-w-[60ch]">The windows look onto the courtyard.</p>}
        </div>
        <div>
          <h2 className="t-h2 mb-6">Room by room</h2>
          <RoomTable layout={a.layout} area={a.area} />
        </div>
      </section>

      <section aria-labelledby="window" className="on-dusk bg-dusk">
        <div className="wrap grid items-end gap-x-16 gap-y-10 pt-14 md:pt-20 lg:grid-cols-2 xl:gap-x-24">
          <div className="lg:pb-20">
            <h2 id="window" className="t-h2 max-w-[16ch]">
              Your window in House {a.house}
            </h2>
            <p className="t-lead mt-4 max-w-[48ch]">
              Floor {a.floor} of {a.floors}, in a house of {info.facade} from stage {info.stage}. On the ground floor there is {info.ground}, and the house looks onto {info.view}.
            </p>
            <Link href={`/houses/${a.house}`} className="btn btn-line mt-8">
              See House {a.house} and its {plural(byHouse(a.house).length, "home")}
            </Link>
          </div>
          <Facade house={house} lit={[a]} numbered label={`Drawing of House ${a.house} with ${a.floors} floors. One window is lit on floor ${a.floor}: ${nameOf(a).toLowerCase()}.`} className="mx-auto max-h-[620px] w-full max-w-[420px]" />
        </div>
      </section>

      <section aria-labelledby="pay" className="wrap section">
        <SectionHead
          id="pay"
          title="What you pay, and when"
          text="The price is the same for each way to pay."
          action={
            <Link href="/purchase#calculator" className="btn btn-line">
              Open the calculator
            </Link>
          }
        />
        <table className="table">
          <caption className="sr-only">Ways to pay for {nameOf(a).toLowerCase()}</caption>
          <thead>
            <tr>
              <th scope="col">Way to pay</th>
              <th scope="col" className="n">
                First
              </th>
              <th scope="col" className="n max-md:!pr-0">
                Then
              </th>
              <th scope="col" className="max-md:hidden md:!pl-10">
                Good to know
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Link href="/purchase/mortgage" className="link">
                  Mortgage
                </Link>
              </th>
              <td className="n">{money(a.price * 0.15)}</td>
              <td className="n max-md:!pr-0">
                <Monthly sum={mortgageFrom(a.price)} />
              </td>
              <td className="max-md:hidden md:!pl-10">15% deposit, 30 years at 3% a year on the family programme</td>
            </tr>
            <tr>
              <th scope="row">
                <Link href="/purchase/installment" className="link">
                  Instalment plan
                </Link>
              </th>
              {months ? (
                <>
                  <td className="n">{money(a.price * 0.2)}</td>
                  <td className="n max-md:!pr-0">
                    <Monthly sum={monthlyPayment(a.price * 0.8, 0, months / 12)} />
                  </td>
                  <td className="max-md:hidden md:!pl-10">
                    No interest, {months} equal payments until the keys in {a.keys}
                  </td>
                </>
              ) : (
                <>
                  <td className="n">{money(a.price * 0.2)}</td>
                  <td className="n max-md:!pr-0">The rest</td>
                  <td className="max-md:hidden md:!pl-10">The keys are due in {a.keys}, so there is little time left to spread payments</td>
                </>
              )}
            </tr>
            <tr>
              <th scope="row">
                <Link href="/purchase/full-payment" className="link">
                  Paying in full
                </Link>
              </th>
              <td className="n">{info.stage === 3 ? money(a.price * 0.93) : "Ask us"}</td>
              <td className="n max-md:!pr-0">Nothing</td>
              <td className="max-md:hidden md:!pl-10">{info.stage === 3 ? "7% off, because the house is in stage 3" : `There is a discount; ask us how large it is in House ${a.house}`}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {similar.length > 0 && (
        <section aria-labelledby="similar" className="wrap pb-16 md:pb-24 xl:pb-32">
          <SectionHead
            id="similar"
            title={
              <>
                Other <span className="whitespace-nowrap">{type.plural.toLowerCase()}</span> at a similar price
              </>
            }
            action={
              <Link href={`/apartments?rooms=${a.rooms}`} className="btn btn-line">
                All {type.plural.toLowerCase()}
              </Link>
            }
          />
          <HomeList homes={similar} />
        </section>
      )}

      <VisitBand title={`See home\u00a0${a.id} in person`} text={`We show you the show flats, the courtyard and House ${a.house}. It takes about 40 minutes and commits you to nothing.`} context={context} />

      <JsonLd data={pageGraph({ ...meta, type: "RealEstateListing", name: meta.title, crumbs: path, main: ID.home(a.id), props: { offers: offerOf(a) }, extra: [homeNode(a)] })} />
    </>
  );
}

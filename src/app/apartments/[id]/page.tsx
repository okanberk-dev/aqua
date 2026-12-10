import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import balcony from "@/assets/photos/balcony.jpg";
import cityView from "@/assets/photos/city-view.jpg";
import construction from "@/assets/photos/construction.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import {
  APARTMENTS,
  getApartment,
  headingOf,
  mortgageFrom,
  pricePerM2,
  similarTo,
  titleOf,
} from "@/lib/apartments";
import { area, money } from "@/lib/format";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FavoriteButton } from "@/components/apartments/FavoriteButton";
import { ApartmentCard } from "@/components/apartments/ApartmentCard";
import { LeadButton } from "@/components/forms/LeadProvider";
import { PlanTabs } from "@/components/apartment/PlanTabs";
import { AdvantagesSlider, type Slide } from "@/components/apartment/AdvantagesSlider";
import { QuestionsBlock } from "@/components/forms/QuestionsBlock";
import { IconArrowDown, IconArrowLong, IconDownload, IconPercent } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return APARTMENTS.map((a) => ({ id: String(a.id) }));
}

export async function generateMetadata({ params }: PageProps<"/apartments/[id]">): Promise<Metadata> {
  const { id } = await params;
  const a = getApartment(Number(id));
  if (!a) return { title: "Apartment not found" };
  return {
    title: `${titleOf(a)} – № ${a.id}`,
    description: `${titleOf(a)} on floor ${a.floor} of house ${a.house}, ${money(a.price)}. Keys ${a.keys}.`,
  };
}

export default async function ApartmentPage({ params }: PageProps<"/apartments/[id]">) {
  const { id } = await params;
  const a = getApartment(Number(id));
  if (!a) notFound();

  const slides: Slide[] = [
    {
      image: balcony,
      wide: true,
      title: a.advantages.includes("TERRACE") ? "Terrace" : "Balcony / loggia",
      text: "A summer room that can easily accommodate a tea corner, a mini-garden with your favorite flowers, a place for sports or work.",
    },
    { image: cityView, title: "View from the window", text: "Open views of the park and the city skyline from the upper floors." },
    { image: genplanHighlight, title: "Location in the complex", text: `House ${a.house} faces the courtyard and the sports ground.` },
    { image: construction, title: "Car-free courtyard", text: "Playgrounds, lawns and walking paths right under your windows." },
  ];

  const facts = [
    ["Building", `№ ${a.house}`],
    ["Floor", `${a.floor} / ${a.floors}`],
    ["Height", `${a.ceiling.toFixed(2)} m`],
    ["Square", area(a.area)],
    ["Cost per m²", money(pricePerM2(a))],
  ];

  return (
    <>
      {/* hero */}
      <section className="wrap">
        <div className="relative flex min-h-[520px] flex-col overflow-hidden rounded-card md:min-h-[560px] md:rounded-frame xl:h-[min(calc(100svh-120px),820px)]">
          <Image src={balcony} alt="" fill preload placeholder="blur" sizes="100vw" className="object-cover object-[60%_50%]" />
          <div className="absolute inset-0 bg-ink/45" />
          <Breadcrumbs
            light
            className="relative px-4 pt-4 md:px-6 md:pt-5"
            items={[
              { href: "/", label: "Main" },
              { href: "/apartments", label: "Apartments" },
              { href: `/apartments?house=${a.house}`, label: `Building ${a.house}` },
              { label: `Floor ${a.floor}` },
              { label: headingOf(a) },
            ]}
          />
          <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-12 text-center text-white">
            <div className="mb-4 flex gap-1.5">
              <FavoriteButton id={a.id} light className="h-9 w-9 rounded-sm border border-white/70 backdrop-blur-sm" />
              <a
                href={a.layout.image.src}
                download={`aqua-plan-${a.id}.png`}
                aria-label="Download the floor plan"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/70 text-white/90 backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
              >
                <IconDownload size={18} />
              </a>
            </div>
            <h1 className="anim-rise text-[clamp(32px,3.4vw,64px)] font-light uppercase leading-none tracking-[-0.06em]">{headingOf(a)}</h1>
            <dl className="mt-6 grid grid-cols-2 gap-x-10 text-left md:gap-x-24">
              <div>
                <dt className="text-[11px] uppercase text-white/50">Price:</dt>
                <dd className="mt-1 text-[clamp(18px,1.4vw,26px)]">{money(a.price)}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase text-white/50">Completion date:</dt>
                <dd className="mt-1 text-[clamp(18px,1.4vw,26px)]">{a.keys}</dd>
              </div>
            </dl>
          </div>
          <a href="#plan" aria-label="Scroll to the floor plan" className="relative mx-auto mb-5 flex h-9 w-9 items-center justify-center rounded-sm border border-white/70 text-white transition-colors hover:bg-white hover:text-ink">
            <IconArrowDown size={16} />
          </a>
        </div>
      </section>

      {/* facts + actions */}
      <section className="wrap grid-12 gap-y-8 pt-8 md:pt-6">
        <dl className="col-span-4 grid grid-cols-3 gap-x-4 gap-y-6 md:col-span-12 md:grid-cols-5 xl:col-span-6">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] uppercase text-ash-40 xl:text-[12px]">{k}</dt>
              <dd className="mt-4 text-[12px] xl:text-[13px]">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="col-span-4 md:col-span-12 xl:col-span-5 xl:col-start-8">
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <LeadButton kind="booking" context={`${headingOf(a)}, ${money(a.price)}`} className="btn btn-solid">
              Book
            </LeadButton>
            <LeadButton kind="advice" context={headingOf(a)} className="btn btn-line">
              Get advice
            </LeadButton>
          </div>
          <Link href="/purchase#calculator" className="group mt-3 flex items-center gap-4 rounded-sm py-1 pr-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-ash-50">
              <IconPercent size={16} />
            </span>
            <span className="t-ui flex-1 text-center">Mortgage from {money(mortgageFrom(a.price))} per month</span>
            <IconArrowLong className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* plan */}
      <section id="plan" className="wrap section-y">
        <Reveal as="h2" className="t-h1 mb-10 md:mb-14">
          Floor plan
        </Reveal>
        <PlanTabs a={a} />
      </section>

      {/* advantages */}
      <section className="wrap section-y !pt-0">
        <Reveal as="h2" className="t-h1 mb-8 max-w-[18ch] md:mb-10">
          Advantages of this apartment
        </Reveal>
        <ul className="mb-8 flex flex-wrap gap-1.5">
          {a.advantages.map((x) => (
            <li key={x} className="chip">
              {x}
            </li>
          ))}
        </ul>
        <AdvantagesSlider slides={slides} />
      </section>

      {/* similar */}
      <section className="wrap section-y !pt-0">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-ash-12 pb-6 md:mb-10">
          <Reveal as="h2" className="t-h1">
            Similar apartments
          </Reveal>
          <Link href="/apartments" className="t-ui link-u shrink-0 hover:opacity-60">
            All apartments
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {similarTo(a).map((s) => (
            <li key={s.id}>
              <ApartmentCard a={s} />
            </li>
          ))}
        </ul>
      </section>

      <QuestionsBlock context={headingOf(a)} />
    </>
  );
}

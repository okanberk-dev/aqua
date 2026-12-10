"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import planAnnotated from "@/assets/plans/plan-annotated.png";
import { APARTMENTS, mortgageFrom, pricePerM2, type Apartment } from "@/lib/apartments";
import { area, cx, money } from "@/lib/format";
import { IconQuestion } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { useLead } from "@/components/forms/LeadProvider";

type Tab = { key: string; label: string; a: Apartment; image: StaticImageData; euroRooms: string };

const byLayout = (key: string) => {
  const list = APARTMENTS.filter((a) => a.layout.key === key);
  return list.sort((x, y) => x.price - y.price)[Math.floor(list.length / 2)] ?? APARTMENTS[0];
};
const big = APARTMENTS.filter((a) => a.rooms === 4).sort((x, y) => y.area - x.area)[0] ?? APARTMENTS[0];

const TABS: Tab[] = [
  { key: "studio", label: "Studio", a: byLayout("studio-wide"), image: byLayout("studio-wide").layout.image, euroRooms: "1" },
  { key: "1bed", label: "1-bed flat", a: byLayout("2room-a"), image: byLayout("2room-a").layout.image, euroRooms: "2E" },
  { key: "2bed", label: "2-bed flat", a: byLayout("3room-a"), image: byLayout("3room-a").layout.image, euroRooms: "3E" },
  { key: "3bed", label: "3-bed flat", a: big, image: planAnnotated, euroRooms: "4E" },
];

export function FloorPlans() {
  const [tab, setTab] = useState(TABS[3].key);
  const [euro, setEuro] = useState(false);
  const open = useLead();
  const t = TABS.find((x) => x.key === tab)!;
  const a = t.a;
  const shown = a.advantages.slice(0, 2);
  const more = a.advantages.length - shown.length;

  return (
    <section id="floor-plans" className="wrap section-y">
      <div className="grid-12 mb-10 gap-y-5 md:mb-16 xl:mb-28">
        <Reveal as="h2" className="t-h1 col-span-4 md:col-span-6">
          Floor plans
        </Reveal>
        <Reveal as="p" delay={120} className="t-body col-span-4 max-w-[46ch] md:col-span-5 md:col-start-7 md:pt-5 xl:col-span-3 xl:col-start-7">
          Four apartment types and nine layouts, each with a real wardrobe niche, a window in every room and a place
          to sit outside. Pick a type to see one of the flats on sale now.
          <Link href="/floor-plans" className="link-u t-ui mt-4 block w-fit hover:opacity-60">
            All floor plans
          </Link>
        </Reveal>
      </div>

      <div className="grid-12 gap-y-8">
        {/* tabs (mobile: above the plan) */}
        <div className="col-span-4 md:col-span-12 xl:hidden">
          <Tabs tab={tab} setTab={setTab} euro={euro} setEuro={setEuro} />
        </div>

        <Reveal className="relative col-span-4 flex aspect-[491/371] items-center justify-center overflow-hidden rounded-card bg-surface md:col-span-12 xl:col-span-6">
          <Image
            key={t.key}
            src={t.image}
            alt={`Floor plan: ${t.label}, ${area(a.area)}`}
            sizes="(min-width: 1280px) 48vw, 96vw"
            className={cx(
              "animate-[fade-in_.6s_var(--ease-soft)] object-contain",
              t.image === planAnnotated ? "h-[96%] w-[96%]" : "h-[72%] w-[72%]",
            )}
          />
        </Reveal>

        <div className="col-span-4 md:col-span-12 xl:col-span-6 xl:col-start-7">
          <div className="hidden xl:block">
            <Tabs tab={tab} setTab={setTab} euro={euro} setEuro={setEuro} />
          </div>

          <dl key={t.key} className="grid animate-[fade-in_.5s] grid-cols-3 gap-4 md:grid-cols-[2fr_1fr_1fr_2fr] xl:mt-16">
            <div className="col-span-3 md:col-span-1">
              <dt className="t-label">Price:</dt>
              <dd className="mt-3">
                <span className="t-price block">{money(a.price)}</span>
                <span className="mt-1 block text-[12px] text-ash-60">{money(pricePerM2(a))}/m²</span>
              </dd>
            </div>
            <div>
              <dt className="t-label">Rooms:</dt>
              <dd className="t-ui mt-3">{euro ? t.euroRooms : Math.max(1, a.rooms)}</dd>
            </div>
            <div>
              <dt className="t-label">Area:</dt>
              <dd className="t-ui mt-3 normal-case">{area(a.area)}</dd>
            </div>
            <div>
              <dt className="t-label">Floor:</dt>
              <dd className="t-ui mt-3">
                {a.floor} / {a.floors}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-2 border-b border-ash-12 pb-8 sm:flex-row xl:mt-12">
            <button type="button" onClick={() => open("booking", `Apartment № ${a.id}`)} className="btn btn-solid btn-lg sm:w-[296px]">
              Reserve
            </button>
            <Link href="/purchase#calculator" className="btn btn-line btn-lg sm:w-[296px]">
              Mortgage from {money(mortgageFrom(a.price))}/month
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-[2fr_3fr]">
            <div>
              <p className="t-label">Finishing:</p>
              <p className="t-ui mt-3">{a.finishing}</p>
            </div>
            <div className="row-span-2">
              <p className="t-label">Advantages:</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {shown.map((x) => (
                  <li key={x} className="chip">
                    {x}
                  </li>
                ))}
                {more > 0 && (
                  <li className="chip" title={a.advantages.slice(2).join(", ")}>
                    +{more}
                  </li>
                )}
              </ul>
            </div>
            <div>
              <p className="t-label">Floor plan:</p>
              <p className="t-ui mt-3">{a.planType === "STANDARD" ? "Two-sided" : a.planType}</p>
            </div>
          </div>

          <Link href={`/apartments/${a.id}`} className="t-ui link-u mt-8 inline-block hover:opacity-60">
            Apartment details
          </Link>
        </div>
      </div>
    </section>
  );
}

function Tabs({
  tab,
  setTab,
  euro,
  setEuro,
}: {
  tab: string;
  setTab: (k: string) => void;
  euro: boolean;
  setEuro: (v: boolean) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
      <div role="tablist" aria-label="Apartment type" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
        {TABS.map((x) => (
          <button
            key={x.key}
            role="tab"
            type="button"
            aria-selected={tab === x.key}
            onClick={() => setTab(x.key)}
            className={cx("btn btn-sm shrink-0", tab === x.key ? "btn-solid" : "btn-line")}
          >
            {x.label}
          </button>
        ))}
      </div>
      <label className="t-ui ml-2 flex cursor-pointer items-center gap-2 xl:ml-4">
        <input type="checkbox" checked={euro} onChange={(e) => setEuro(e.target.checked)} className="h-3.5 w-3.5 accent-ink" />
        Euro
        <span className="text-ash-40" title="Euro format: the kitchen and living room form one space, so it is counted as a room">
          <IconQuestion size={14} />
        </span>
      </label>
    </div>
  );
}

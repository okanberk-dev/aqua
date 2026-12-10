import Image from "next/image";
import Link from "next/link";
import { LAYOUTS, ROOM_TYPES, byRooms, layoutsOf, statsOf, APARTMENTS } from "@/lib/apartments";
import { area, money } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { itemList } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { FaqList } from "@/components/page/FaqList";
import { CtaBlock } from "@/components/page/CtaBlock";
import { SectionHead } from "@/components/page/SectionHead";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/ui/Icons";

const all = statsOf(APARTMENTS);

export const metadata = pageMeta({
  title: "Floor plans: studios to 3-bedroom flats",
  description: `${LAYOUTS.length} layouts in ${site.name}: studios, 1-, 2- and 3-bedroom flats from ${area(Math.floor(all.minArea))} to ${area(Math.ceil(all.maxArea))}, priced from ${money(all.minPrice)}.`,
  path: "/floor-plans",
});

export default function FloorPlansPage() {
  const types = ROOM_TYPES.map((t) => ({ t, s: statsOf(byRooms(t.rooms)), layouts: layoutsOf(t.rooms) }));
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Floor plans" }]}
        title="Floor plans"
        lead={`${site.name} has four apartment types and ${LAYOUTS.length} layouts – from ${area(Math.floor(all.minArea))} studios to ${area(Math.ceil(all.maxArea))} 3-bedroom flats. Prices start at ${money(all.minPrice)}; every layout comes with rough, fine or designer finishing.`}
      />

      <section className="wrap pb-20 md:pb-28" aria-label="Apartment types">
        <ul className="flex flex-col gap-2">
          {types.map(({ t, s, layouts }, i) => (
            <Reveal as="li" key={t.slug} delay={i * 80}>
              <Link
                href={`/floor-plans/${t.slug}`}
                className="group grid-12 items-center gap-y-6 rounded-sm bg-surface-2 p-5 transition-colors hover:bg-surface md:p-6 xl:p-8"
              >
                <div className="col-span-4 md:col-span-5 xl:col-span-4">
                  <p className="t-label">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="t-h2 mt-3">{t.plural}</h2>
                  <p className="t-body mt-4 max-w-[40ch]">Best for {t.suits}.</p>
                </div>
                <dl className="col-span-4 grid grid-cols-3 gap-4 md:col-span-7 xl:col-span-4">
                  {[
                    ["On sale", String(s.count)],
                    ["Area", `${Math.floor(s.minArea)}–${Math.ceil(s.maxArea)} m²`],
                    ["Price from", money(s.minPrice)],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="t-label">{k}</dt>
                      <dd className="mt-2 text-[15px] tracking-[-0.02em] xl:text-[18px]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="col-span-4 flex items-center justify-between gap-3 md:col-span-12 xl:col-span-4">
                  <div className="flex gap-2">
                    {layouts.slice(0, 3).map((l) => (
                      <span key={l.key} className="flex h-20 w-20 items-center justify-center rounded-sm bg-white p-2 xl:h-24 xl:w-24">
                        <Image src={l.image} alt="" sizes="96px" className="max-h-full w-auto object-contain" />
                      </span>
                    ))}
                  </div>
                  <span className="btn btn-line btn-icon shrink-0 group-hover:bg-ink group-hover:text-white">
                    <IconArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap section-y !pt-0">
        <SectionHead title="Good to know about layouts" />
        <FaqList
          schemaPath="/floor-plans"
          items={[
            { q: "What is a euro layout?", a: "The kitchen is part of a large living room. A euro 1-bedroom flat has one bedroom plus a kitchen-living room." },
            { q: "How high are the ceilings?", a: "2.85 m in most apartments and 3.05 m in apartments marked “ceiling from 3 m”." },
            { q: "Can I change the layout?", a: "Non-load-bearing partitions can be moved within the rules of the building permit. Our architects will help you check a change before you buy." },
            { q: "Which finishing options are there?", a: "Rough finishing for your own design, fine finishing ready to move in, and designer finishing with built-in kitchen and hallway furniture." },
          ]}
        />
      </section>

      <CtaBlock title="Not sure which layout fits?" text="Tell us who will live in the apartment and we will pick three options for your budget." context="Floor plans" />

      <JsonLd data={itemList("Apartment types", ROOM_TYPES.map((t) => ({ url: `/floor-plans/${t.slug}`, name: t.plural })))} />
    </>
  );
}

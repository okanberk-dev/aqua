import Image from "next/image";
import cityView from "@/assets/photos/city-view.jpg";
import hero from "@/assets/photos/hero.jpg";
import { CAT_TITLE, HIGHLIGHTS, POIS, TRAVEL, type Cat } from "@/lib/content/location";
import { pageMeta } from "@/lib/seo";
import { residence } from "@/lib/schema";
import { fullAddress, site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { FaqList } from "@/components/page/FaqList";
import { CtaBlock } from "@/components/page/CtaBlock";
import { LinkGrid } from "@/components/page/LinkGrid";
import { Infrastructure } from "@/components/home/Infrastructure";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: `Location: ${site.location.district}, ${site.location.city}`,
  description: `${site.name} in ${site.location.district}, ${site.location.city}: 9 minutes on foot to the lake, 2 to the bus, ${site.location.cityCentre}. Schools and parks nearby.`,
  path: "/location",
  image: cityView,
  imageAlt: "View over the town from the upper floors",
});

const ORDER: Cat[] = ["park", "kids", "school", "shop", "health", "sport", "transport"];

export default function LocationPage() {
  const groups = ORDER.map((c) => ({ c, items: POIS.filter((p) => p.cat === c).sort((a, b) => a.min - b.min) }));
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Location" }]}
        title={`${site.location.district}, ${site.location.city}`}
        lead={`${site.name} stands between the town and the water at ${fullAddress}. The Blue Lake promenade is a 9-minute walk away, the bus stop 2 minutes and the train station 15 minutes – ${site.location.cityCentre}.`}
      />

      <section className="wrap pb-20 md:pb-28" aria-label="Highlights">
        <dl className="grid-12 gap-y-8">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.label} delay={i * 90} className="col-span-2 flex flex-col border-t border-ash-12 pt-4 md:col-span-3">
              <dt className="t-label order-2 mt-3 max-w-[24ch]">{h.label}</dt>
              <dd className="t-h1 order-1">{h.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <Infrastructure title="Map of the area" text="Filter by category and hover a point to see the walking time from the neighbourhood." more={false} />

      <section className="wrap pb-20 md:pb-28" aria-labelledby="travel">
        <SectionHead id="travel" title="Getting to the city" />
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {TRAVEL.map((t, i) => (
            <Reveal as="li" key={t.mode} delay={i * 80} className="flex min-h-[200px] flex-col justify-between rounded-sm bg-surface-2 p-5 xl:p-6">
              <span className="t-ui">{t.mode}</span>
              <span>
                <span className="t-h2 block">{t.time}</span>
                <span className="t-body mt-3 block">{t.text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="nearby">
        <SectionHead id="nearby" title="What is nearby" text="Walking times are measured from the main entrance of the courtyard." />
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {groups.map(({ c, items }) => (
            <div key={c}>
              <h3 className="t-ui border-b border-ink pb-3">{CAT_TITLE[c]}</h3>
              <ul>
                {items.map((p) => (
                  <li key={p.id} className="border-b border-ash-12 py-4">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className="text-[14px] tracking-[-0.02em] xl:text-[16px]">{p.name}</span>
                      <span className="t-label shrink-0">{p.min} min walk</span>
                    </p>
                    <p className="t-body mt-2 !text-[12px] xl:!text-[13px]">{p.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Address">
        <div className="grid-12 gap-y-6 overflow-hidden rounded-card bg-surface-2">
          <div className="col-span-4 p-5 md:col-span-6 md:p-8 xl:p-10">
            <h2 className="t-h2">Address</h2>
            <address className="t-statement mt-6 not-italic">{fullAddress}</address>
            <p className="t-body mt-6 max-w-[44ch]">
              The sales pavilion and show flats are next to House 1 and open {site.hours.label.toLowerCase()}. Free parking for visitors at the pavilion.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={site.phone.href} className="btn btn-solid btn-sm">
                {site.phone.display}
              </a>
            </div>
          </div>
          <div className="relative col-span-4 min-h-[260px] md:col-span-6">
            <Image src={hero} alt="Lakeshore Drive at dusk with the first houses of the neighbourhood" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_60%]" />
          </div>
        </div>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <SectionHead title="Questions about the area" />
        <FaqList
          schemaPath="/location"
          items={[
            { q: `How far is ${site.name} from the city centre?`, a: `${site.location.cityCentre.charAt(0).toUpperCase()}${site.location.cityCentre.slice(1)}; 25 minutes by bus and about 20 minutes by car.` },
            { q: "How far is the lake?", a: "The Blue Lake promenade and beach are a 9-minute walk from the courtyard." },
            { q: "Which schools are nearby?", a: "School № 5 is a 7-minute walk away and the Lyceum of Arts 12 minutes. A kindergarten for 120 children is inside the neighbourhood." },
            { q: "Is the area quiet?", a: "Yes. The houses are set back from the Coastal Highway behind a park strip, and courtyards are closed to cars." },
          ]}
        />
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Read more">
        <LinkGrid
          links={[
            { href: "/journal/blue-lake-neighbourhood-guide", title: "Neighbourhood guide", text: "The lake, the eco-trail and everyday life around Blue Lake." },
            { href: "/genplan", title: "General plan", text: "Six houses, courtyards and what is on each ground floor." },
            { href: "/apartments", title: "Choose an apartment", text: "Filter by rooms, floor, price and view." },
          ]}
        />
      </section>

      <CtaBlock title="Come and see it in person" text="Book a visit to the sales pavilion: we will show you the show flats, the courtyard and the way to the lake." context="Location" button="Book a visit" />

      <JsonLd data={residence()} />
    </>
  );
}

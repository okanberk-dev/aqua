import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import genplan from "@/assets/photos/genplan.jpg";
import { HOUSES, HOUSE_INFO, HOUSE_PROGRESS, ROOM_TYPES, byHouse, getHouse, statsOf } from "@/lib/apartments";
import { area, cx, money } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { houseNode } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { Facts } from "@/components/page/Facts";
import { SectionHead } from "@/components/page/SectionHead";
import { CtaBlock } from "@/components/page/CtaBlock";
import { Catalog } from "@/components/apartments/Catalog";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return HOUSES.map((h) => ({ id: h.id }));
}

export async function generateMetadata({ params }: PageProps<"/houses/[id]">): Promise<Metadata> {
  const h = getHouse((await params).id);
  if (!h) return { title: "Not found" };
  const s = statsOf(byHouse(h.id));
  const info = HOUSE_INFO[h.id];
  return pageMeta({
    title: `House ${h.id}: ${h.floors} floors, keys ${h.keys}`,
    description: `House ${h.id} of ${site.name}: ${h.floors} floors, ${info.facade}. ${s.count} apartments on sale from ${money(s.minPrice)}, keys ${h.keys}.`,
    path: `/houses/${h.id}`,
  });
}

export default async function HousePage({ params }: PageProps<"/houses/[id]">) {
  const h = getHouse((await params).id);
  if (!h) notFound();
  const list = byHouse(h.id);
  const s = statsOf(list);
  const info = HOUSE_INFO[h.id];
  const done = HOUSE_PROGRESS[h.id];
  const idx = HOUSES.findIndex((x) => x.id === h.id);
  const prev = HOUSES[(idx - 1 + HOUSES.length) % HOUSES.length];
  const next = HOUSES[(idx + 1) % HOUSES.length];
  const mix = ROOM_TYPES.map((t) => ({ t, s: statsOf(list.filter((a) => a.rooms === t.rooms)) })).filter((x) => x.s.count);

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { href: "/genplan", label: "General plan" }, { label: `House ${h.id}` }]}
        title={`House ${h.id}`}
        lead={`House ${h.id} is a ${h.floors}-floor building in stage ${info.stage} of ${site.name}, with a facade of ${info.facade}. On the ground floor there is a ${info.ground}; windows look onto ${info.view}. Keys are handed over in ${h.keys}; ${s.count} apartments are on sale from ${money(s.minPrice)}.`}
      >
        <div className="col-span-4 md:col-span-12">
          <Facts
            items={[
              ["Floors", String(h.floors)],
              ["Keys", h.keys],
              ["Built", `${done}%`],
              ["On sale", `${s.count} apartments`],
              ["Price from", money(s.minPrice)],
            ]}
          />
        </div>
      </PageIntro>

      <section className="wrap pb-20 md:pb-28" aria-label="Position on the general plan">
        <div className="grid-12 gap-y-6">
          <div className="relative col-span-4 overflow-hidden rounded-card md:col-span-8">
            <Image src={genplan} alt={`General plan of ${site.name} with House ${h.id} marked`} sizes="(min-width: 768px) 66vw, 100vw" placeholder="blur" className="h-auto w-full" />
            {HOUSES.map((x) => (
              <Link
                key={x.id}
                href={`/houses/${x.id}`}
                aria-current={x.id === h.id ? "page" : undefined}
                className={cx(
                  "t-ui absolute flex h-8 -translate-x-1/2 -translate-y-1/2 items-center rounded-sm border px-3 shadow-[0_2px_10px_rgb(0_0_0/0.12)] transition-colors",
                  x.id === h.id ? "z-10 border-ink bg-ink text-white" : "border-white bg-white/80 text-ink hover:bg-white max-md:hidden",
                )}
                style={{ left: `${x.pin.x}%`, top: `${x.pin.y}%` }}
              >
                House {x.id}
              </Link>
            ))}
          </div>
          <div className="col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="t-label">Construction</p>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="t-h2">{done}%</span>
                <span className="t-ui">keys {h.keys}</span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ash-12">
                <div className="h-full rounded-full bg-teal" style={{ width: `${done}%` }} />
              </div>
              <Link href="/progress" className="link-u t-ui mt-5 inline-block hover:opacity-60">
                Photo reports
              </Link>
            </div>
            <dl className="flex flex-col">
              {[
                ["Facade", info.facade],
                ["Ground floor", info.ground],
                ["Views", info.view],
                ["Parking", "Underground, with lift access"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-ash-12 py-3 text-[13px] xl:text-[14px]">
                  <dt className="text-ash-40">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {mix.length > 0 && (
        <section className="wrap pb-20 md:pb-28" aria-labelledby="mix">
          <SectionHead id="mix" title="Apartment mix" />
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {mix.map(({ t, s: ts }) => (
              <li key={t.slug}>
                <Link href={`/floor-plans/${t.slug}`} className="flex h-full flex-col justify-between gap-8 rounded-sm bg-surface-2 p-5 transition-colors hover:bg-surface">
                  <span className="t-ui">{t.plural}</span>
                  <span>
                    <span className="block text-[clamp(22px,2vw,36px)] tracking-[-0.04em]">{ts.count} on sale</span>
                    <span className="t-label mt-2 block">
                      {area(Math.floor(ts.minArea))}–{area(Math.ceil(ts.maxArea))} · from {money(ts.minPrice)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap pb-20 md:pb-28" aria-labelledby="on-sale">
        <SectionHead id="on-sale" title={`Apartments in House ${h.id}`} />
        <Catalog source={list} syncUrl={false} emptyText={`No apartments in House ${h.id} match these filters`} />
      </section>

      <nav aria-label="Other houses" className="wrap flex items-center justify-between gap-4 border-t border-ash-12 py-6">
        <Link href={`/houses/${prev.id}`} className="t-ui hover:opacity-60">
          ← House {prev.id}
        </Link>
        <Link href="/genplan" className="t-label hover:text-ink">
          All houses
        </Link>
        <Link href={`/houses/${next.id}`} className="t-ui hover:opacity-60">
          House {next.id} →
        </Link>
      </nav>

      <CtaBlock title={`Visit House ${h.id}`} text="Our managers will show you the house, the courtyard and the apartments that are still available." context={`House ${h.id}`} button="Book a visit" />

      <JsonLd data={houseNode(h, s.count)} />
    </>
  );
}

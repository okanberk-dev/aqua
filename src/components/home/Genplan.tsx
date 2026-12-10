"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import genplan from "@/assets/photos/genplan.jpg";
import { HOUSES, houseStats } from "@/lib/apartments";
import { money, cx } from "@/lib/format";
import { IconArrowRight, IconClose, IconExpand } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

function Pins({ active, setActive }: { active: string | null; setActive: (id: string | null) => void }) {
  return (
    <>
      {HOUSES.map((h) => {
        const st = houseStats(h.id);
        const on = active === h.id;
        const below = h.pin.y < 30;
        return (
          <div
            key={h.id}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${h.pin.x}%`, top: `${h.pin.y}%` }}
            onMouseEnter={() => setActive(h.id)}
            onMouseLeave={() => setActive(null)}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setActive(on ? null : h.id)}
              onFocus={() => setActive(h.id)}
              className={cx(
                "t-ui flex h-8 items-center whitespace-nowrap rounded-sm border px-3 shadow-[0_2px_10px_rgb(0_0_0/0.12)] transition-colors xl:h-9",
                on ? "border-ink bg-ink text-white" : "border-white bg-white text-ink hover:border-ink",
              )}
            >
              House {h.id}
            </button>
            <div
              role="tooltip"
              className={cx(
                "absolute left-1/2 w-60 -translate-x-1/2 rounded-sm bg-white p-4 text-ink shadow-[0_12px_40px_rgb(0_0_0/0.18)] transition-[opacity,transform] duration-300",
                below ? "top-[calc(100%+8px)]" : "bottom-[calc(100%+8px)]",
                on ? "visible opacity-100" : "invisible translate-y-1 opacity-0",
              )}
            >
              <p className="t-ui mb-3">House {h.id}</p>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-3 text-[12px]">
                <div>
                  <dt className="t-label !text-[11px]">Floors</dt>
                  <dd className="mt-1">{h.floors}</dd>
                </div>
                <div>
                  <dt className="t-label !text-[11px]">Keys</dt>
                  <dd className="mt-1">{h.keys}</dd>
                </div>
                <div>
                  <dt className="t-label !text-[11px]">On sale</dt>
                  <dd className="mt-1">{st.count} apartments</dd>
                </div>
                <div>
                  <dt className="t-label !text-[11px]">Price</dt>
                  <dd className="mt-1">from {money(st.from)}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-col border-t border-ash-12">
                <Link href={`/houses/${h.id}`} className="t-ui flex items-center justify-between py-2.5 hover:opacity-60">
                  About the house <IconArrowRight size={14} />
                </Link>
                <Link href={`/apartments?house=${h.id}`} className="t-ui flex items-center justify-between border-t border-ash-12 pt-2.5 hover:opacity-60">
                  Choose apartment <IconArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export function Genplan({ heading = true }: { heading?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const full = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // on phones the plan is wider than the screen – start centred
  useEffect(() => {
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.55;
  }, []);

  return (
    <section id="genplan" className={heading ? "wrap section-y" : "wrap pb-20 md:pb-28"}>
      {heading && (
        <div className="grid-12 mb-8 gap-y-5 md:mb-12 xl:mb-16">
          <Reveal as="h2" className="t-h1 col-span-4 md:col-span-6">
            Six houses, one courtyard
          </Reveal>
          <Reveal as="div" delay={120} className="col-span-4 md:col-span-5 md:col-start-7 md:pt-4 xl:col-span-4 xl:col-start-7 xl:pt-6">
            <p className="t-body max-w-[46ch]">
              {site.name} is built around a car-free courtyard and a sports ground. The houses step down from 14 floors
              at the lake side to 9 at the boulevard, so every courtyard gets sun in the afternoon. Hover or tap a house
              to see what is on sale.
            </p>
            <Link href="/genplan" className="link-u t-ui mt-5 inline-block hover:opacity-60">
              Explore the general plan
            </Link>
          </Reveal>
        </div>
      )}

      <Reveal className="relative overflow-hidden rounded-card">
        <div ref={scroller} className="no-scrollbar overflow-x-auto overscroll-x-contain">
          <div className="relative aspect-[2352/1065] w-[230%] sm:w-[160%] md:w-full">
            <Image
              src={genplan}
              alt="Aerial view of the AQUA Residence general plan: six houses around a sports ground and courtyards"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 100vw, 230vw"
              className="object-cover"
            />
            <Pins active={active} setActive={setActive} />
          </div>
        </div>

        <Link
          href="/apartments"
          className="t-ui absolute left-3 top-3 z-20 flex h-9 items-center rounded-sm border-[1.5px] border-ink bg-white px-3 transition-colors hover:bg-ink hover:text-white md:left-4 md:top-4 xl:h-11 xl:px-4"
        >
          Select by parameters
        </Link>
        <button
          type="button"
          aria-label="Open the general plan in full screen"
          onClick={() => full.current?.showModal()}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-sm bg-white text-ink transition-colors hover:bg-ink hover:text-white md:right-4 md:top-4 xl:h-11 xl:w-11"
        >
          <IconExpand size={18} />
        </button>
      </Reveal>

      <dialog
        ref={full}
        aria-label="General plan"
        className="m-auto h-[min(92dvh,1100px)] w-[min(96vw,2400px)] overflow-hidden rounded-card bg-ink p-0"
        onClick={(e) => e.target === e.currentTarget && full.current?.close()}
      >
        <div className="relative h-full w-full overflow-auto">
          <div className="relative mx-auto aspect-[2352/1065] min-w-[900px] max-w-full" style={{ maxHeight: "100%" }}>
            <Image src={genplan} alt="" fill sizes="96vw" className="object-contain" />
            <Pins active={active} setActive={setActive} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => full.current?.close()}
          aria-label="Close"
          className="btn btn-white btn-icon absolute right-4 top-4 z-30"
        >
          <IconClose size={18} />
        </button>
      </dialog>
    </section>
  );
}

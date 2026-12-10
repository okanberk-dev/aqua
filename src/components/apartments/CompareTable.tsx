"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { APARTMENTS, ADVANTAGES, headingOf, mortgageFrom, pricePerM2, roomTypeOf, type Apartment } from "@/lib/apartments";
import { useCompare } from "@/lib/compare";
import { area, cx, money } from "@/lib/format";
import { IconClose } from "@/components/ui/Icons";

type Row = { label: string; value: (a: Apartment) => string; best?: (list: Apartment[]) => number; key?: (a: Apartment) => number };

const ROWS: Row[] = [
  { label: "Price", value: (a) => money(a.price), key: (a) => a.price, best: (l) => Math.min(...l.map((a) => a.price)) },
  { label: "Price per m²", value: (a) => money(pricePerM2(a)), key: pricePerM2, best: (l) => Math.min(...l.map(pricePerM2)) },
  { label: "Mortgage from", value: (a) => `${money(mortgageFrom(a.price))}/month` },
  { label: "Area", value: (a) => area(a.area), key: (a) => a.area, best: (l) => Math.max(...l.map((a) => a.area)) },
  { label: "Type", value: (a) => roomTypeOf(a.rooms).name + (a.euro ? " (euro)" : "") },
  { label: "Floor", value: (a) => `${a.floor} of ${a.floors}` },
  { label: "House", value: (a) => `№ ${a.house}` },
  { label: "Keys", value: (a) => a.keys },
  { label: "Ceiling", value: (a) => `${a.ceiling.toFixed(2)} m` },
  { label: "Finishing", value: (a) => a.finishing.toLowerCase() },
  { label: "Layout", value: (a) => (a.planType === "STANDARD" ? "two-sided" : a.planType.toLowerCase()) },
];

export function CompareTable() {
  const { ids, remove, clear } = useCompare();
  const list = useMemo(() => ids.map((id) => APARTMENTS.find((a) => a.id === id)).filter((a): a is Apartment => !!a), [ids]);

  if (!list.length) {
    return (
      <div className="flex flex-col items-start gap-5 border-t border-ash-12 py-16">
        <p className="t-h3 max-w-[30ch]">Nothing to compare yet</p>
        <p className="t-body max-w-[52ch]">Press “Compare” on up to four apartment cards in the catalogue, then come back here to see them side by side.</p>
        <Link href="/apartments" className="btn btn-solid">
          Open the catalogue
        </Link>
      </div>
    );
  }

  const advs = ADVANTAGES.filter((adv) => list.some((a) => a.advantages.includes(adv)));
  const cols = { gridTemplateColumns: `minmax(120px,180px) repeat(${list.length}, minmax(200px,1fr))` };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between border-b border-ash-12 pb-4">
        <p className="t-ui">
          {list.length} of 4 apartments
        </p>
        <button type="button" onClick={clear} className="t-label hover:text-ink">
          Clear all
        </button>
      </div>
      <div className="no-scrollbar overflow-x-auto">
        <div role="table" aria-label="Apartment comparison" className="min-w-max">
          <div role="row" className="grid gap-4" style={cols}>
            <span role="columnheader" className="sr-only">
              Parameter
            </span>
            <span aria-hidden />
            {list.map((a) => (
              <div role="columnheader" key={a.id} className="relative rounded-sm bg-surface p-3">
                <button type="button" onClick={() => remove(a.id)} aria-label={`Remove ${headingOf(a)}`} className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-sm bg-white hover:bg-ink hover:text-white">
                  <IconClose size={12} />
                </button>
                <Link href={`/apartments/${a.id}`} className="group block">
                  <span className="flex aspect-[4/3] items-center justify-center">
                    <Image src={a.layout.image} alt={`Floor plan of № ${a.id}`} sizes="240px" className="max-h-[85%] w-auto object-contain" />
                  </span>
                  <span className="t-ui mt-2 block group-hover:opacity-60">{headingOf(a)}</span>
                </Link>
              </div>
            ))}
          </div>
          {ROWS.map((r) => {
            const best = r.best?.(list);
            return (
              <div role="row" key={r.label} className="grid gap-4 border-b border-ash-12 py-3 text-[13px] xl:text-[14px]" style={cols}>
                <span role="rowheader" className="t-label self-center">
                  {r.label}
                </span>
                {list.map((a) => {
                  const win = list.length > 1 && best !== undefined && r.key?.(a) === best;
                  return (
                    <span role="cell" key={a.id} className={cx("self-center", win && "font-medium text-teal")}>
                      {r.value(a)}
                      {win && <span className="sr-only"> (best)</span>}
                    </span>
                  );
                })}
              </div>
            );
          })}
          {advs.map((adv) => (
            <div role="row" key={adv} className="grid gap-4 border-b border-ash-12 py-3 text-[13px]" style={cols}>
              <span role="rowheader" className="t-label self-center">
                {adv.toLowerCase()}
              </span>
              {list.map((a) => (
                <span role="cell" key={a.id} className={a.advantages.includes(adv) ? "text-ink" : "text-ash-25"}>
                  {a.advantages.includes(adv) ? "Yes" : "—"}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

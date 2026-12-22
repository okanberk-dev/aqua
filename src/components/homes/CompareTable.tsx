"use client";

import Link from "next/link";
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { PlanToScale, frameOf } from "@/components/plan/PlanImage";
import { APARTMENTS, FEATURES, FINISH, mortgageFrom, nameOf, pricePerM2, titleOf, typeOf, type Apartment } from "@/lib/apartments";
import { useCompare } from "@/lib/compare";
import { cx, money } from "@/lib/format";

type Row = { label: string; value: (a: Apartment) => string; best?: { word: string; of: (a: Apartment) => number; pick: (...n: number[]) => number } };

const ROWS: Row[] = [
  { label: "Price", value: (a) => money(a.price), best: { word: "lowest", of: (a) => a.price, pick: Math.min } },
  { label: "Price per m²", value: (a) => money(pricePerM2(a)), best: { word: "lowest", of: pricePerM2, pick: Math.min } },
  { label: "Mortgage a month", value: (a) => `from ${money(mortgageFrom(a.price))}` },
  { label: "Area", value: (a) => `${a.area} m²`, best: { word: "largest", of: (a) => a.area, pick: Math.max } },
  { label: "Type", value: typeOf },
  { label: "Kitchen", value: (a) => (a.openPlan ? "Open to the living room" : "Separate") },
  { label: "House", value: (a) => `House ${a.house}` },
  { label: "Floor", value: (a) => `${a.floor} of ${a.floors}`, best: { word: "highest", of: (a) => a.floor, pick: Math.max } },
  { label: "Keys", value: (a) => a.keys },
  { label: "Ceilings", value: (a) => `${a.ceiling.toFixed(2)} m` },
  { label: "Finish", value: (a) => FINISH[a.finish].name },
];
/** these are already rows of their own */
const IN_ROWS = ["3 m ceilings", "Ready to move in", "Designer finish", "Shell finish"];

export function CompareTable({ empty }: { empty: ReactNode }) {
  const { ids, ready, remove, clear, max } = useCompare();
  const list = useMemo(() => ids.map((id) => APARTMENTS.find((a) => a.id === id)).filter((a): a is Apartment => !!a), [ids]);

  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;
  if (!list.length) return empty;

  const features = FEATURES.filter((x) => !IN_ROWS.includes(x) && list.some((a) => a.features.includes(x)));
  const frame = frameOf(list);
  return (
    <div className="wrap pb-20 md:pb-32">
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
        <h2 className="t-h3">
          {list.length} of {max} homes
        </h2>
        {list.length < max && (
          <Link href="/apartments" className="btn btn-line btn-sm">
            Add another home
          </Link>
        )}
        <button type="button" onClick={clear} className="link min-h-11 font-semibold">
          Remove all
        </button>
      </div>
      {/* The roles keep it a table for screen readers on phones, where .stack changes how the rows are laid out. */}
      <div className="relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Comparison table, scrolls sideways">
        <table role="table" className="table stack md:min-w-(--wide) md:table-fixed" style={{ "--n": list.length, "--wide": `${150 + list.length * 200}px` } as CSSProperties}>
          <caption className="sr-only">Homes side by side</caption>
          <colgroup>
            <col className="w-[150px] md:w-[200px]" />
          </colgroup>
          <thead role="rowgroup">
            <tr role="row">
              <td role="cell" />
              {list.map((a) => (
                <th key={a.id} role="columnheader" scope="col">
                  <PlanToScale layout={a.layout} max={frame} alt={`Floor plan of ${nameOf(a).toLowerCase()}`} eager />
                  <Link href={`/apartments/${a.id}`} className="link t-fig mt-5 inline-block text-[19px]">
                    {nameOf(a)}
                  </Link>
                  <span className="mt-2 block text-[16px] font-normal">{titleOf(a)}</span>
                  <button type="button" onClick={() => remove(a.id)} className="link min-h-11 text-[16px] font-normal">
                    Remove<span className="sr-only"> {nameOf(a)}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {ROWS.map((r) => {
              const best = r.best && list.length > 1 ? r.best.pick(...list.map(r.best.of)) : undefined;
              const unique = best !== undefined && list.filter((a) => r.best!.of(a) === best).length === 1;
              return (
                <tr key={r.label} role="row">
                  <th role="rowheader" scope="row">
                    {r.label}
                  </th>
                  {list.map((a) => {
                    const win = unique && r.best!.of(a) === best;
                    return (
                      <td key={a.id} role="cell" className={cx(win && "font-semibold")}>
                        {r.value(a)}
                        {win && `, ${r.best!.word}`}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            {features.map((x) => (
              <tr key={x} role="row">
                <th role="rowheader" scope="row">
                  {x}
                </th>
                {list.map((a) => (
                  <td key={a.id} role="cell" className={a.features.includes(x) ? undefined : "text-lake-soft"}>
                    {a.features.includes(x) ? "Yes" : "No"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { FROM_THE_LAKE, getHouse, type Apartment } from "@/lib/apartments";
import { LANDSCAPE, ROW, TREES, houseMarkup, houseX } from "@/lib/facade";
import { cx } from "@/lib/format";
import { Window } from "./Window";

/**
 * The six houses in a row with the given homes lit; each lit window opens its home. Belongs on `dusk`.
 * The drawing is a shortcut for the pointer: the page next to it says and links the same.
 */
export function Row({ lit, className }: { lit: Apartment[]; className?: string }) {
  return (
    <div className={cx(lit.length ? "no-scrollbar overflow-x-auto overscroll-x-contain" : "overflow-hidden", className)}>
      <div className="mx-auto w-full min-w-[980px] max-w-[1536px]">
        <svg viewBox={`0 ${ROW.top} ${ROW.width} ${ROW.ground - ROW.top}`} aria-hidden className="block w-full lg:overflow-visible">
          <g dangerouslySetInnerHTML={{ __html: LANDSCAPE }} />
          {FROM_THE_LAKE.map((id, i) => (
            <g key={id} transform={`translate(${houseX(i)} ${ROW.ground})`}>
              <g dangerouslySetInnerHTML={{ __html: houseMarkup(id, getHouse(id)!.floors) }} />
              {lit
                .filter((a) => a.house === id)
                .map((a) => (
                  <Window key={a.id} a={a} />
                ))}
            </g>
          ))}
          <g dangerouslySetInnerHTML={{ __html: TREES }} />
        </svg>
      </div>
    </div>
  );
}

import type { Apartment, House } from "@/lib/apartments";
import { BASE, FLOOR, HOUSE_W, ROOF, houseHeight, houseMarkup } from "@/lib/facade";
import { cx } from "@/lib/format";
import { Light, Window } from "./Window";

/**
 * One house. `lit` are the homes whose lights are on. With a `label` it is a picture; without one the
 * windows link to their homes, and the page lists the same homes as text.
 * With `numbered` the storeys are numbered along the left side.
 */
export function Facade({ house, lit, label, numbered, dark, className }: { house: House; lit: Apartment[]; label?: string; numbered?: boolean; dark?: boolean; className?: string }) {
  const H = houseHeight(house.floors) + ROOF;
  const left = numbered ? 22 : 4;
  return (
    <svg viewBox={`${-left} ${-H} ${left + HOUSE_W + 16} ${H}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className={cx("block", className)}>
      {numbered &&
        Array.from({ length: house.floors }, (_, i) => i + 1).map((f) => (
          <text key={f} x={-7} y={f === 1 ? -BASE / 2 + 4 : -BASE - (f - 1) * FLOOR + 14} textAnchor="end" fontSize={8.5} className={dark ? "fill-foam" : "fill-lake"}>
            {f}
          </text>
        ))}
      <g dangerouslySetInnerHTML={{ __html: houseMarkup(house.id, house.floors) }} />
      {lit.map((a) => (label ? <Light key={a.id} a={a} /> : <Window key={a.id} a={a} />))}
    </svg>
  );
}

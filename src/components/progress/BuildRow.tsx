import Link from "next/link";
import { FROM_THE_LAKE, HOUSE_PROGRESS, getHouse } from "@/lib/apartments";
import { HOUSE_W, ROOF, houseHeight, houseMarkup, houseOutline } from "@/lib/facade";

const HOUSES = [...FROM_THE_LAKE].reverse().map((id) => getHouse(id)!);
const TALLEST = Math.max(...HOUSES.map((h) => houseHeight(h.floors))) + ROOF;

/** The six houses at one scale, filled from the ground up to the share of the work that is done. */
export function BuildRow() {
  return (
    <ul className="grid grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-10">
      {HOUSES.map((h) => {
        const done = HOUSE_PROGRESS[h.id];
        const full = houseHeight(h.floors) + (done > 95 ? ROOF : 0);
        const built = (full * done) / 100;
        return (
          <li key={h.id} className="group relative flex flex-col justify-end">
            <svg viewBox={`-3 ${-TALLEST} ${HOUSE_W + 17} ${TALLEST}`} aria-hidden className="block w-full">
              <defs>
                <clipPath id={`built-${h.id}`}>
                  <rect x={-3} y={-built} width={HOUSE_W + 18} height={built} />
                </clipPath>
              </defs>
              <g dangerouslySetInnerHTML={{ __html: houseOutline(h.floors, "#6b858a") }} />
              <g clipPath={`url(#built-${h.id})`} dangerouslySetInnerHTML={{ __html: houseMarkup(h.id, h.floors) }} />
            </svg>
            <div className="border-t-[1.5px] border-lake pt-3 leading-snug">
              <h3 className="t-h3">
                <Link href={`/houses/${h.id}`} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
                  House {h.id}
                </Link>
              </h3>
              <p className="mt-1">
                {done}% built
                <br />
                <span className="text-lake-soft">Keys {h.keys}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

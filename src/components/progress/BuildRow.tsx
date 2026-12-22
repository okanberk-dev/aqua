import Link from "next/link";
import { Scene } from "@/components/facade/Scene";
import { FROM_THE_LAKE, HOUSE_PROGRESS, getHouse } from "@/lib/apartments";

const HOUSES = [...FROM_THE_LAKE].reverse().map((id) => getHouse(id)!);

/** The six houses at one scale, filled from the ground up to the share of the work that is done. */
export function BuildRow() {
  return (
    <ul className="grid grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-10">
      {HOUSES.map((h) => (
        <li key={h.id} className="group relative flex flex-col justify-end">
          <Scene name={`house-${h.id}`} className="block h-auto w-full" />
          <div className="border-t-[1.5px] border-lake pt-3 leading-snug">
            <h3 className="t-h3">
              <Link href={`/houses/${h.id}`} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
                House {h.id}
              </Link>
            </h3>
            <p className="mt-1">
              {HOUSE_PROGRESS[h.id]}% built
              <br />
              <span className="text-lake-soft">Keys {h.keys}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

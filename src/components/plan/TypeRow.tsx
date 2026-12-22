import Link from "next/link";
import { ONE_OF_EACH, ROOM_TYPES, byRooms, statsOf } from "@/lib/apartments";
import { money, plural } from "@/lib/format";
import { PlanImage } from "./PlanImage";
import { ScaleBar } from "./ScaleBar";

const MAX = { w: Math.max(...ONE_OF_EACH.map((l) => l.w)) };
/** share of the width a plan can take on phones, where the text stands beside it */
const PHONE = 0.42;

/**
 * One plan of each type, side by side at one scale. On wide screens the columns are as wide as the
 * plans; below that all columns are equal and the plan takes its share of the column.
 */
export function TypeRow() {
  return (
    <div>
      <ul className="grid gap-y-10 md:grid-cols-4 md:gap-x-8 xl:grid-cols-[var(--plans)] xl:gap-x-12" style={{ ["--plans" as string]: ONE_OF_EACH.map((l) => `${l.w}fr`).join(" ") }}>
        {ONE_OF_EACH.map((l) => {
          const t = ROOM_TYPES.find((x) => x.rooms === l.rooms)!;
          const s = statsOf(byRooms(l.rooms));
          return (
            <li key={l.key} className="group relative grid grid-cols-[42%_1fr] items-end gap-x-6 md:flex md:flex-col md:justify-end">
              <div className="w-full">
                <PlanImage layout={l} alt={`Example plan of a ${t.name.toLowerCase()}`} className="block h-auto w-[var(--w)] xl:w-full" style={{ ["--w" as string]: `${(l.w / MAX.w) * 100}%` }} />
              </div>
              <div className="border-lake md:mt-5 md:w-full md:border-t-[1.5px] md:pt-4">
                <h3 className="t-h3">
                  <Link href={`/floor-plans/${t.slug}`} className="underline decoration-field decoration-[1.5px] underline-offset-[0.24em] after:absolute after:inset-0 after:content-[''] group-hover:decoration-lake group-hover:decoration-[3px]">
                    {t.plural}
                  </Link>
                </h3>
                <p className="mt-2 leading-snug">
                  {Math.floor(s.minArea)} to {Math.ceil(s.maxArea)} m²
                  <br />
                  from {money(s.minPrice)}
                  <br />
                  <span className="text-lake-soft">{plural(s.count, "home")}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 md:hidden">
        <ScaleBar max={{ w: MAX.w / PHONE }} />
      </div>
    </div>
  );
}

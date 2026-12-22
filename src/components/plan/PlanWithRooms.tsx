import { PLANS, planFrame, roomAreas } from "@/lib/plans";
import type { Layout } from "@/lib/apartments";
import { cx } from "@/lib/format";
import { PlanImage } from "./PlanImage";

/** widths of the drawing from which the name of a room fits next to the furniture; below it only the area is shown */
const NAME_FROM = {
  240: "@min-[240px]:inline",
  440: "@min-[440px]:inline",
  520: "@min-[520px]:inline",
  580: "@min-[580px]:inline",
  660: "@min-[660px]:inline",
  740: "@min-[740px]:inline",
  820: "@min-[820px]:inline",
};

/** A large plan with the name and area of every room written into it. The same facts are in RoomTable. */
export function PlanWithRooms({ layout, area, alt, className }: { layout: Layout; area: number; alt: string; className?: string }) {
  const spec = PLANS[layout.key];
  const f = planFrame(spec);
  const areas = roomAreas(spec, area, false);
  const namesFrom = spec.w < 500 ? 240 : 440;
  return (
    <div className={cx("@container", className)}>
      <div className="relative">
        <PlanImage layout={layout} alt={alt} eager className="block h-auto w-full" />
        <div aria-hidden>
          {spec.rooms.map((r, i) => {
            const [x, y] = r.label;
            return (
              <span
                key={r.name}
                className={cx("absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-1 text-center text-[15px] leading-[1.25]", r.kind === "out" && "bg-white/85")}
                style={{ left: `${((x - f.x) / f.w) * 100}%`, top: `${((y - f.y) / f.h) * 100}%` }}
              >
                <span className={cx("hidden font-semibold", NAME_FROM[r.nameFrom ?? namesFrom])}>
                  {r.name}
                  <br />
                </span>
                <span className="tabular-nums">{areas[i].area.toFixed(1)}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function RoomTable({ layout, area }: { layout: Layout; area: number }) {
  const rooms = roomAreas(PLANS[layout.key], area);
  return (
    <table className="table">
      <caption className="sr-only">Rooms and their areas</caption>
      <thead>
        <tr>
          <th scope="col">Room</th>
          <th scope="col" className="n">
            Area, m²
          </th>
        </tr>
      </thead>
      <tbody>
        {rooms.map((r) => (
          <tr key={r.name}>
            <th scope="row" className="!font-normal">
              {r.name}
            </th>
            <td className="n">{r.area.toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Total</th>
          <td className="n">{area.toFixed(1)}</td>
        </tr>
      </tfoot>
    </table>
  );
}

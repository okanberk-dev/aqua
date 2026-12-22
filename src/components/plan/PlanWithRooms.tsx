import { PLANS, planFrame, roomAreas } from "@/lib/plans";
import type { Layout } from "@/lib/apartments";
import { cx } from "@/lib/format";
import { PlanImage } from "./PlanImage";

/** from this width the names of the rooms fit into the drawing; below it only their areas are shown */
const NAMES_FROM: Record<number, string> = {
  0: "@min-[200px]:inline",
  2: "@min-[420px]:inline",
  3: "@min-[520px]:inline",
  4: "@min-[660px]:inline",
};

/** A large plan with the name and area of every room written into it. The same facts are in RoomTable. */
export function PlanWithRooms({ layout, area, alt, className }: { layout: Layout; area: number; alt: string; className?: string }) {
  const spec = PLANS[layout.key];
  const f = planFrame(spec);
  const areas = roomAreas(spec, area, false);
  return (
    <div className={cx("@container", className)}>
      <div className="relative">
        <PlanImage layout={layout} alt={alt} eager className="block h-auto w-full" />
        <div aria-hidden>
          {spec.rooms.map((r, i) => {
            const [x, y] = r.label ?? [r.at[0] + r.at[2] / 2, r.at[1] + r.at[3] / 2];
            return (
              <span
                key={r.name}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white/85 px-1 text-center text-[15px] leading-[1.25]"
                style={{ left: `${((x - f.x) / f.w) * 100}%`, top: `${((y - f.y) / f.h) * 100}%` }}
              >
                <span className={cx("hidden font-semibold", NAMES_FROM[layout.rooms])}>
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

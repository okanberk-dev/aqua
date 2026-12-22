import { POIS } from "@/lib/content/location";
import { cx } from "@/lib/format";

const LAST = 15;
/** stops from this minute on are too close to the right edge for a label that runs to the right */
const TURN = 13;
/** places grouped by minute, nearest first */
const STOPS = [...new Set(POIS.map((p) => p.min))].sort((a, b) => a - b).map((min) => ({ min, places: POIS.filter((p) => p.min === min) }));

/** Places on a line of walking minutes from the courtyard. Below 1180 px the labels would touch, so there it is a list. */
export function WalkingAxis({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ol className="min-[1180px]:hidden">
        {STOPS.map((s) => (
          <li key={s.min} className="flex items-baseline gap-5 border-t border-line py-3">
            <span className="t-fig w-[72px] shrink-0 text-[20px]">{s.min} min</span>
            <span>{s.places.map((p) => p.name).join(", ")}</span>
          </li>
        ))}
      </ol>
      <div className="relative hidden h-[250px] min-[1180px]:block">
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-lake" />
        <span aria-hidden className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 bg-lake" />
        <ol>
          {STOPS.map((s, i) => {
            const above = i % 2 === 0;
            const late = s.min >= TURN;
            return (
              <li key={s.min} className={cx("absolute flex w-[168px] flex-col", above ? "bottom-1/2 justify-end" : "top-1/2 justify-start", late && "items-end text-right")} style={late ? { right: `${(1 - s.min / LAST) * 100}%` } : { left: `${(s.min / LAST) * 100}%` }}>
                <span aria-hidden className={cx("w-[1.5px] bg-lake", above ? "order-2 h-7" : "h-7")} />
                <span className={cx("leading-snug", above ? "pb-2" : "pt-2")}>
                  <span className="t-fig block text-[22px]">{s.min} min</span>
                  {s.places.map((p) => (
                    <span key={p.id} className="block text-[16px]">
                      {p.name}
                    </span>
                  ))}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

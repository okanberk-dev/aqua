"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CATS, ICON, POIS, type Cat } from "@/lib/content/location";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";

/** small houses scattered over a quarter; the seed keeps server and browser identical */
function quarter(x: number, y: number, w: number, h: number, seed: number) {
  let s = seed;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const cols = Math.max(1, Math.floor(w / 46));
  const rows = Math.max(1, Math.floor(h / 40));
  let d = "";
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      if (r() < 0.22) continue;
      const bw = 18 + r() * 18;
      const bh = 14 + r() * 16;
      d += `M${(x + i * (w / cols) + 4 + r() * 6).toFixed(1)} ${(y + j * (h / rows) + 4 + r() * 6).toFixed(1)}h${bw.toFixed(1)}v${bh.toFixed(1)}h-${bw.toFixed(1)}z`;
    }
  return d;
}
const TOWN =
  quarter(120, 80, 220, 160, 3) + quarter(380, 60, 280, 120, 7) + quarter(700, 80, 180, 120, 11) + quarter(120, 280, 160, 160, 17) + quarter(640, 300, 200, 130, 23) + quarter(900, 330, 200, 110, 29) + quarter(120, 520, 260, 150, 31) + quarter(540, 600, 220, 110, 37);
const TREES = Array.from({ length: 26 }, (_, i) => ({ x: 1000 + ((i * 53) % 170), y: 600 + ((i * 37) % 130), r: 6 + (i % 3) * 2 }));

const ORDER: Cat[] = ["shop", "kids", "school", "health", "sport", "park", "transport"];
/** labels that would run over a neighbour go to the left of their mark */
const LEFT = new Set(["p1", "p2", "p4", "p11", "p13"]);

/** the part of the drawing that is shown, and the middle of the courtyard in it */
const BOX = { x: 60, y: 40, w: 1140, h: 700 };
const COURTYARD_X = 456;

/** The illustrated map and the list of the same places. Choosing a kind of place dims the rest. */
export function AreaMap() {
  const id = useId();
  const [cat, setCat] = useState<Cat | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  // a map wider than the screen opens on the courtyard
  useEffect(() => {
    const el = strip.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = ((COURTYARD_X - BOX.x) / BOX.w) * el.scrollWidth - el.clientWidth / 2;
  }, []);
  const groups = ORDER.filter((c) => !cat || c === cat).map((c) => ({ c, items: POIS.filter((p) => p.cat === c).sort((a, b) => a.min - b.min) }));

  return (
    <div>
      <div role="group" aria-label="Kind of place" className="mb-6 flex flex-wrap gap-2">
        <button type="button" className="chip" aria-pressed={!cat} onClick={() => setCat(null)}>
          All places
        </button>
        {ORDER.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {CATS[c]}
          </button>
        ))}
      </div>

      <div ref={strip} tabIndex={0} role="group" aria-label="Map; on small screens it scrolls sideways" className="no-scrollbar -mx-5 overflow-x-auto overscroll-x-contain md:-mx-8 lg:-mx-12 xl:mx-0">
        <svg viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`} className="block w-[1140px] max-w-none xl:w-full" role="img" aria-label={`Drawn map of the area around ${site.name}. The places on it are listed below.`}>
          <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="var(--color-mist)" />
          <path d="M800 470C860 430 990 440 1040 500S1060 660 960 690 760 660 770 590C776 540 770 500 800 470z" fill="#8DB7B6" />
          <path d="M1040 500C1100 460 1160 470 1210 430" fill="none" stroke="#8DB7B6" strokeWidth="16" />
          {TREES.map((t, i) => (
            <circle key={i} cx={t.x} cy={t.y} r={t.r} fill="#A9C4B4" />
          ))}
          <g fill="none" stroke="#fff">
            <path id={`${id}-highway`} d="M-20 520C200 500 420 520 560 560S690 660 700 780" strokeWidth="22" />
            <path id={`${id}-avenue`} d="M560-20C540 180 520 360 470 520S420 700 400 780" strokeWidth="18" />
            <path d="M-20 260H1220M880-20C870 160 900 300 860 420" strokeWidth="12" />
            <path d="M100-20V780" strokeWidth="10" />
          </g>
          <path d={TOWN} fill="var(--color-line)" />
          <g fontSize="15" className="fill-lake-soft">
            <text dy="5">
              <textPath href={`#${id}-highway`} startOffset="13%">
                Coastal Highway
              </textPath>
            </text>
            <text dy="5">
              <textPath href={`#${id}-avenue`} startOffset="10%">
                Park Avenue
              </textPath>
            </text>
            <text x="905" y="642" textAnchor="middle" fontSize="17" className="fill-lake">
              Blue Lake
            </text>
          </g>

          {/* the neighbourhood: six houses around the courtyard */}
          <path d="M352 322L526 300 560 446 388 480z" fill="var(--color-dusk)" />
          <path d="M372 336h34v18h-34zM420 330h36v18h-36zM474 324h36v18h-36zM384 440h38v18h-38zM440 432h38v18h-38zM496 424h38v18h-38z" fill="var(--color-lake)" />
          <text x="455" y="398" textAnchor="middle" fontSize="20" className="fill-lake font-display">
            {site.name}
          </text>

          {POIS.map((p) => {
            const off = cat && p.cat !== cat;
            const on = active === p.id;
            const left = LEFT.has(p.id);
            return (
              <g key={p.id} transform={`translate(${p.x} ${p.y})`} opacity={off ? 0.2 : 1} onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)}>
                <circle r="16" fill={on ? "var(--color-lamp)" : "var(--color-lake)"} />
                <path d={ICON[p.cat]} fill="none" stroke={on ? "var(--color-lake)" : "#fff"} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
                <text x={left ? -23 : 23} y="0" textAnchor={left ? "end" : "start"} fontSize="16" className="fill-lake font-semibold" stroke={p.id === "p9" ? "#8DB7B6" : "var(--color-mist)"} strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">
                  {p.name}
                  <tspan x={left ? -23 : 23} dy="17" className="font-normal">
                    {p.min} min
                  </tspan>
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="t-small mt-3 text-lake-soft">A drawing, not to scale. The minutes are walking times from the main entrance of the courtyard.</p>

      <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {groups.map(({ c, items }) => (
          <section key={c} aria-labelledby={`${id}-${c}`}>
            <h3 id={`${id}-${c}`} className="t-h3 border-b-[1.5px] border-lake pb-3">
              {CATS[c]}
            </h3>
            <ul>
              {items.map((p) => (
                <li key={p.id} className={cx("border-b border-line py-4 transition-colors duration-150", active === p.id && "bg-mist")} onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)}>
                  <p className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold">{p.name}</span>
                    <span className="t-fig shrink-0 text-[18px]">{p.min} min</span>
                  </p>
                  <p className="mt-1 text-lake-soft">{p.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

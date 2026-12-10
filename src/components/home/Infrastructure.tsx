"use client";

import { useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/format";
import { IconClose } from "@/components/ui/Icons";
import { site } from "@/lib/site";

type Cat = "school" | "kids" | "sport" | "shop" | "park" | "transport" | "health";
const CATS: { key: Cat | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "school", label: "Schools" },
  { key: "kids", label: "Kindergartens" },
  { key: "shop", label: "Shops" },
  { key: "sport", label: "Sport" },
  { key: "park", label: "Parks" },
  { key: "health", label: "Health" },
  { key: "transport", label: "Transport" },
];

type Poi = { id: string; cat: Cat; x: number; y: number; name: string; min: number };
const POIS: Poi[] = [
  { id: "p1", cat: "school", x: 418, y: 238, name: "School № 5", min: 7 },
  { id: "p2", cat: "school", x: 742, y: 498, name: "Lyceum of Arts", min: 12 },
  { id: "p3", cat: "kids", x: 612, y: 452, name: "Kindergarten “Sunny”", min: 3 },
  { id: "p4", cat: "kids", x: 300, y: 470, name: "Kindergarten “Bright”", min: 6 },
  { id: "p5", cat: "sport", x: 676, y: 242, name: "Fitness club & pool", min: 8 },
  { id: "p6", cat: "sport", x: 930, y: 250, name: "City stadium", min: 14 },
  { id: "p7", cat: "shop", x: 560, y: 300, name: "Supermarket", min: 2 },
  { id: "p8", cat: "shop", x: 250, y: 190, name: "Riverside mall", min: 10 },
  { id: "p9", cat: "park", x: 872, y: 560, name: "Blue Lake park", min: 9 },
  { id: "p10", cat: "park", x: 1062, y: 640, name: "Eco-trail", min: 12 },
  { id: "p11", cat: "transport", x: 478, y: 556, name: "Bus stop", min: 2 },
  { id: "p12", cat: "transport", x: 760, y: 120, name: "Train station", min: 15 },
  { id: "p13", cat: "health", x: 330, y: 330, name: "Clinic", min: 6 },
];

const ICON: Record<Cat, string> = {
  school: "M-6 -2 L0 -5 L6 -2 L0 1 Z M-4 -1 V3 C-2 5 2 5 4 3 V-1",
  kids: "M-5 4 V-1 H-1 V4 Z M1 4 V-4 H5 V4 Z M-5 -3 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0",
  shop: "M-5 -2 H5 L4 5 H-4 Z M-2.5 -2 V-3.5 a2.5 2.5 0 0 1 5 0 V-2",
  sport: "M-6 0 H6 M-4.5 -3 V3 M4.5 -3 V3 M-2.5 -1.5 V1.5 M2.5 -1.5 V1.5",
  park: "M0 -6 L5 2 H-5 Z M0 2 V6",
  transport: "M-5 -5 H5 V3 H-5 Z M-5 -1 H5 M-3 5 V3 M3 5 V3",
  health: "M-1.5 -5 H1.5 V-1.5 H5 V1.5 H1.5 V5 H-1.5 V1.5 H-5 V-1.5 H-1.5 Z",
};

/* deterministic little houses for the pastel quarters */
function quarter(x: number, y: number, w: number, h: number, seed: number, fill: string) {
  const out: { x: number; y: number; w: number; h: number; fill: string }[] = [];
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cols = Math.max(1, Math.floor(w / 46));
  const rows = Math.max(1, Math.floor(h / 40));
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      if (r() < 0.22) continue;
      const bw = 18 + r() * 18;
      const bh = 14 + r() * 16;
      out.push({ x: x + i * (w / cols) + 4 + r() * 6, y: y + j * (h / rows) + 4 + r() * 6, w: bw, h: bh, fill });
    }
  return out;
}

function MapSvg({ cat, active, setActive }: { cat: Cat | "all"; active: string | null; setActive: (id: string | null) => void }) {
  const blocks = useMemo(
    () => [
      ...quarter(120, 80, 220, 160, 3, "var(--color-map-peach)"),
      ...quarter(380, 60, 280, 120, 7, "var(--color-map-blue)"),
      ...quarter(700, 80, 180, 120, 11, "var(--color-map-lemon)"),
      ...quarter(120, 280, 160, 160, 17, "var(--color-map-lemon)"),
      ...quarter(640, 300, 200, 130, 23, "var(--color-map-peach)"),
      ...quarter(900, 330, 200, 110, 29, "var(--color-map-blue)"),
      ...quarter(120, 520, 260, 150, 31, "var(--color-map-blue)"),
      ...quarter(540, 600, 220, 110, 37, "var(--color-map-lemon)"),
    ],
    [],
  );
  return (
    <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`Map of the area around ${site.brand} Residence`}>
      <rect width="1200" height="760" fill="#fbfbfa" />
      {/* lake & park */}
      <path d="M800 470 C 860 430, 990 440, 1040 500 C 1090 560, 1060 660, 960 690 C 860 720, 760 660, 770 590 C 776 540, 770 500, 800 470 Z" fill="var(--color-teal-tint)" stroke="#cfe7e1" strokeWidth="2" />
      <path d="M1040 500 C 1100 460, 1160 470, 1210 430" fill="none" stroke="#d9eee9" strokeWidth="16" strokeLinecap="round" />
      <text x="905" y="590" textAnchor="middle" className="fill-teal text-[15px] uppercase tracking-[0.04em]">Blue lake</text>
      {Array.from({ length: 26 }).map((_, i) => (
        <circle key={i} cx={1000 + ((i * 53) % 170)} cy={600 + ((i * 37) % 130)} r={6 + (i % 3) * 2} fill="#e2efe0" />
      ))}
      {/* roads */}
      <g fill="none" stroke="#e8e7e6" strokeLinecap="round">
        <path id="road-a" d="M-20 520 C 200 500, 420 520, 560 560 S 690 660, 700 780" strokeWidth="22" />
        <path id="road-b" d="M560 -20 C 540 180, 520 360, 470 520 S 420 700, 400 780" strokeWidth="18" />
        <path d="M-20 260 H 1220" strokeWidth="12" />
        <path d="M880 -20 C 870 160, 900 300, 860 420" strokeWidth="12" />
        <path d="M100 -20 V 780" strokeWidth="10" />
      </g>
      <g className="fill-ash-50 text-[12px] uppercase tracking-[0.06em]">
        <text dy="-16">
          <textPath href="#road-a" startOffset="8%">Coastal highway</textPath>
        </text>
        <text dy="-14">
          <textPath href="#road-b" startOffset="6%">Park avenue</textPath>
        </text>
      </g>
      {/* quarters */}
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={b.fill} stroke="#ecdcc8" strokeOpacity=".5" />
      ))}
      {/* the plot */}
      <g>
        <path d="M360 330 L 520 310 L 548 440 L 396 470 Z" fill="var(--color-apricot)" stroke="var(--color-ink)" strokeWidth="1.5" />
        <path d="M352 318 C 420 296, 520 292, 556 320 C 580 350, 572 470, 520 482 C 450 498, 372 492, 350 460 C 330 420, 334 360, 370 330" fill="none" stroke="var(--color-ink)" strokeWidth="1.2" strokeDasharray="4 5" />
        <text x="454" y="398" textAnchor="middle" className="fill-ink text-[22px] tracking-[-0.04em]">{site.brand}</text>
      </g>
      {/* points of interest */}
      {POIS.map((p) => {
        const visible = cat === "all" || p.cat === cat;
        const on = active === p.id;
        return (
          <g
            key={p.id}
            transform={`translate(${p.x} ${p.y})`}
            className="cursor-pointer transition-opacity duration-300"
            style={{ opacity: visible ? 1 : 0.12 }}
            onMouseEnter={() => setActive(p.id)}
            onMouseLeave={() => setActive(null)}
            onClick={() => setActive(on ? null : p.id)}
            tabIndex={visible ? 0 : -1}
            role="button"
            aria-label={`${p.name}, ${p.min} minutes walk`}
            onFocus={() => setActive(p.id)}
            onBlur={() => setActive(null)}
          >
            <circle r="21" fill={on ? "var(--color-ink)" : "#fff"} stroke="var(--color-ink)" strokeWidth="1.5" />
            <path d={ICON[p.cat]} transform="scale(1.25)" fill="none" stroke={on ? "#fff" : "var(--color-ink)"} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
            {on && (
              <g transform="translate(28 -22)">
                <rect width={Math.max(150, p.name.length * 9.2 + 24)} height="44" rx="6" fill="var(--color-ink)" />
                <text x="12" y="19" className="fill-white text-[13px]">{p.name}</text>
                <text x="12" y="35" className="fill-white/60 text-[11px] uppercase">{p.min} min walk</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Infrastructure() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [active, setActive] = useState<string | null>(null);
  const full = useRef<HTMLDialogElement>(null);
  const list = POIS.filter((p) => cat === "all" || p.cat === cat).sort((a, b) => a.min - b.min);

  return (
    <section id="infrastructure" className="wrap section-y">
      <div className="grid-12 gap-y-8">
        <div className="col-span-4 md:col-span-12 xl:col-span-4">
          <Reveal as="h2" className="t-h1">
            Developed infrastructure
          </Reveal>
          <Reveal as="p" delay={100} className="t-body mt-6 max-w-[44ch]">
            Now you can enjoy the outdoors much more often and explore new routes with your family, since most active
            recreation areas are located very close to home.
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-1" role="toolbar" aria-label="Filter places">
            {CATS.map((c) => (
              <button key={c.key} type="button" className="chip-toggle" aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>
                {c.label}
              </button>
            ))}
          </div>
          <ul className="mt-8 hidden max-h-[300px] overflow-y-auto xl:block">
            {list.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(p.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(p.id)}
                  onBlur={() => setActive(null)}
                  className={cx(
                    "flex w-full items-baseline justify-between border-b border-ash-12 py-3 text-left transition-colors",
                    active === p.id ? "text-ink" : "text-ash-70",
                  )}
                >
                  <span className="text-[13px]">{p.name}</span>
                  <span className="t-label">{p.min} min</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row xl:flex-col xl:items-start">
            <a href="#contacts" className="btn btn-solid btn-sm sm:w-56">
              Learn more
            </a>
            <button type="button" className="btn btn-line btn-sm sm:w-56" onClick={() => full.current?.showModal()}>
              Open full map
            </button>
          </div>
        </div>

        <Reveal className="col-span-4 overflow-hidden rounded-card border border-ash-12 md:col-span-12 xl:col-span-8 xl:min-h-[640px]">
          <div className="no-scrollbar h-full overflow-x-auto">
            <div className="aspect-[1200/760] w-[200%] sm:w-[140%] md:w-full xl:aspect-auto xl:h-full">
              <MapSvg cat={cat} active={active} setActive={setActive} />
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={full}
        aria-label="Area map"
        className="m-auto w-[min(96vw,1800px)] overflow-hidden rounded-card bg-white p-0"
        onClick={(e) => e.target === e.currentTarget && full.current?.close()}
      >
        <div className="no-scrollbar overflow-x-auto">
          <div className="aspect-[1200/760] min-w-[900px]">
            <MapSvg cat={cat} active={active} setActive={setActive} />
          </div>
        </div>
        <button type="button" onClick={() => full.current?.close()} aria-label="Close" className="btn btn-line btn-icon absolute right-4 top-4 bg-white">
          <IconClose size={18} />
        </button>
      </dialog>
    </section>
  );
}

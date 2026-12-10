"use client";

import Image from "next/image";
import { useState } from "react";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import cityView from "@/assets/photos/city-view.jpg";
import type { Apartment } from "@/lib/apartments";
import { cx } from "@/lib/format";

const TABS = [
  { key: "furniture", label: "With furniture" },
  { key: "bare", label: "Without furniture" },
  { key: "genplan", label: "On the general plan" },
  { key: "building", label: "In the building" },
  { key: "floor", label: "On the floor" },
  { key: "view", label: "View from the window" },
] as const;
type Key = (typeof TABS)[number]["key"];

function Building({ a }: { a: Apartment }) {
  const h = 26;
  const top = 40;
  return (
    <svg viewBox={`0 0 420 ${top + a.floors * h + 60}`} className="h-[88%] w-auto max-w-full" role="img" aria-label={`House ${a.house}, floor ${a.floor} of ${a.floors}`}>
      <rect x="90" y={top - 14} width="240" height="14" fill="var(--color-ash-25)" />
      {Array.from({ length: a.floors }).map((_, i) => {
        const floor = a.floors - i;
        const y = top + i * h;
        const on = floor === a.floor;
        return (
          <g key={floor}>
            <rect x="80" y={y} width="260" height={h - 3} rx="2" fill={on ? "var(--color-apricot)" : "#fff"} stroke="var(--color-ink)" strokeWidth={on ? 1.5 : 0.8} />
            {Array.from({ length: 8 }).map((__, w) => (
              <rect key={w} x={92 + w * 31} y={y + 6} width="18" height={h - 15} fill={on ? "var(--color-ink)" : "var(--color-ash-12)"} opacity={on ? 0.8 : 1} />
            ))}
            <text x="66" y={y + h / 2 + 2} textAnchor="end" className={cx("text-[11px]", on ? "fill-ink" : "fill-ash-40")}>
              {floor}
            </text>
          </g>
        );
      })}
      <rect x="40" y={top + a.floors * h + 4} width="340" height="2" fill="var(--color-ink)" />
      <text x="210" y={top + a.floors * h + 36} textAnchor="middle" className="fill-ink text-[13px] uppercase">
        House {a.house} · floor {a.floor}
      </text>
    </svg>
  );
}

function FloorPlate({ a }: { a: Apartment }) {
  const units = [
    { x: 20, y: 20, w: 150, h: 120 },
    { x: 172, y: 20, w: 96, h: 120 },
    { x: 270, y: 20, w: 96, h: 120 },
    { x: 368, y: 20, w: 172, h: 120 },
    { x: 20, y: 200, w: 172, h: 120 },
    { x: 194, y: 200, w: 120, h: 120 },
    { x: 316, y: 200, w: 96, h: 120 },
    { x: 414, y: 200, w: 126, h: 120 },
  ];
  const mine = a.id % units.length;
  return (
    <svg viewBox="0 0 560 360" className="h-auto w-[92%]" role="img" aria-label={`Position of apartment ${a.id} on floor ${a.floor}`}>
      <rect x="10" y="10" width="540" height="320" rx="4" fill="#fff" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="20" y="148" width="520" height="44" fill="var(--color-surface-2)" />
      <rect x="250" y="152" width="60" height="36" fill="var(--color-ash-12)" stroke="var(--color-ash-40)" />
      <text x="280" y="175" textAnchor="middle" className="fill-ash-50 text-[10px] uppercase">Lift</text>
      {units.map((u, i) => (
        <g key={i}>
          <rect x={u.x} y={u.y} width={u.w} height={u.h} fill={i === mine ? "var(--color-apricot)" : "#fff"} stroke="var(--color-ink)" strokeWidth="1.5" />
          <text x={u.x + u.w / 2} y={u.y + u.h / 2 + 4} textAnchor="middle" className={cx("text-[12px]", i === mine ? "fill-ink" : "fill-ash-40")}>
            {i === mine ? `№ ${a.id}` : "—"}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function PlanTabs({ a }: { a: Apartment }) {
  const [tab, setTab] = useState<Key>("furniture");

  return (
    <div className="grid-12 gap-y-6">
      <div className="col-span-4 flex flex-col md:col-span-12 xl:col-span-5">
        <div role="tablist" aria-label="Floor plan views" className="grid grid-cols-2 border-t border-ash-25">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={cx(
                "border-b border-ash-25 py-2.5 text-left text-[11px] uppercase tracking-[-0.02em] transition-colors xl:text-[12px]",
                tab === t.key ? "text-ink" : "text-ash-40 hover:text-ash-70",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2 xl:mt-auto xl:pt-10">
          <span className="mr-4 text-[12px] xl:text-[13px]">Suitable for</span>
          {a.suitableFor.map((s) => (
            <span key={s} className="rounded-[4px] bg-surface-2 px-2.5 py-1.5 text-[11px] text-ash-50 xl:text-[12px]">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-6 hidden border-b border-ash-25 xl:block" />
      </div>

      <div
        role="tabpanel"
        className="relative col-span-4 flex aspect-[4/3] items-center justify-center overflow-hidden border-ash-25 bg-surface md:col-span-12 xl:col-span-7 xl:aspect-[584/432] xl:border-b xl:border-l"
      >
        <div key={tab} className="flex h-full w-full animate-[fade-in_.5s] items-center justify-center">
          {(tab === "furniture" || tab === "bare") && (
            <Image
              src={a.layout.image}
              alt={`Floor plan of apartment ${a.id} ${tab === "bare" ? "without" : "with"} furniture`}
              sizes="(min-width: 1280px) 50vw, 90vw"
              className={cx("h-[80%] w-[84%] object-contain", tab === "bare" && "[filter:url(#aqua-no-furniture)]")}
            />
          )}
          {tab === "genplan" && (
            <Image src={genplanHighlight} alt="Aerial view of the complex with the apartment’s house highlighted" fill placeholder="blur" sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
          )}
          {tab === "building" && <Building a={a} />}
          {tab === "floor" && <FloorPlate a={a} />}
          {tab === "view" && (
            <Image src={cityView} alt="View from the window: city skyline and the park" fill placeholder="blur" sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
          )}
        </div>
      </div>

      {/* morphological "opening": thin furniture strokes disappear, thick walls stay */}
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="aqua-no-furniture" colorInterpolationFilters="sRGB">
          <feMorphology operator="dilate" radius="2" />
          <feMorphology operator="erode" radius="2" />
        </filter>
      </svg>
    </div>
  );
}

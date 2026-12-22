"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { IconClose, IconFilter } from "@/components/ui/Icons";
import { APARTMENTS, FEATURES, HOUSES, KEYS_OPTIONS, ROOM_TYPES, maxArea, maxFloor, maxPrice, minArea, minPrice, pricePerM2, type Apartment, type Feature } from "@/lib/apartments";
import { num, plural } from "@/lib/format";
import { HomeList, widestOf } from "./HomeCard";

const PRICE = { min: Math.floor(minPrice / 1000) * 1000, max: Math.ceil(maxPrice / 1000) * 1000 };
const PAGE = 12;

type RangeKey = "floor" | "area" | "price";
type Filters = {
  keys: string;
  rooms: string;
  openPlan: boolean;
  house: string;
  /** what the person typed, "" = no limit */
  range: Record<RangeKey, [string, string]>;
  features: Feature[];
};
const NONE: Filters = { keys: "", rooms: "", openPlan: false, house: "", range: { floor: ["", ""], area: ["", ""], price: ["", ""] }, features: [] };

const SORTS = {
  "price-asc": { label: "Lowest price first", fn: (a: Apartment, b: Apartment) => a.price - b.price },
  "price-desc": { label: "Highest price first", fn: (a: Apartment, b: Apartment) => b.price - a.price },
  "ppm-asc": { label: "Lowest price per m² first", fn: (a: Apartment, b: Apartment) => pricePerM2(a) - pricePerM2(b) },
  "area-desc": { label: "Largest first", fn: (a: Apartment, b: Apartment) => b.area - a.area },
  "area-asc": { label: "Smallest first", fn: (a: Apartment, b: Apartment) => a.area - b.area },
  "floor-desc": { label: "Highest floor first", fn: (a: Apartment, b: Apartment) => b.floor - a.floor },
} as const;
type Sort = keyof typeof SORTS;
const isSort = (s: string | null): s is Sort => !!s && s in SORTS;

const digits = (s: string) => s.replace(/[^\d.]/g, "");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const inRange = (value: number, [from, to]: [string, string]) => (from === "" || value >= Number(digits(from))) && (to === "" || value <= Number(digits(to)));

function matches(a: Apartment, f: Filters) {
  return (
    (f.keys === "" || KEYS_OPTIONS.findIndex((k) => k === a.keys) <= KEYS_OPTIONS.findIndex((k) => k === f.keys)) &&
    (f.rooms === "" || a.rooms === Number(f.rooms)) &&
    (!f.openPlan || a.openPlan) &&
    (f.house === "" || a.house === f.house) &&
    inRange(a.floor, f.range.floor) &&
    inRange(a.area, f.range.area) &&
    inRange(a.price, f.range.price) &&
    f.features.every((x) => a.features.includes(x))
  );
}

/** Filters ⇄ address bar, so a filtered list can be shared or bookmarked. */
function toQuery(f: Filters, sort: Sort) {
  const q = new URLSearchParams();
  if (f.keys) q.set("keys", f.keys);
  if (f.rooms) q.set("rooms", f.rooms);
  if (f.openPlan) q.set("euro", "1");
  if (f.house) q.set("house", f.house);
  for (const k of ["floor", "area", "price"] as const) if (f.range[k][0] || f.range[k][1]) q.set(k, f.range[k].map(digits).join("-"));
  if (f.features.length) q.set("adv", f.features.map(slug).join(","));
  if (sort !== "price-asc") q.set("sort", sort);
  return q.toString();
}
function fromQuery(q: URLSearchParams): Filters {
  const range = (k: RangeKey): [string, string] => {
    const m = q.get(k)?.match(/^([\d.]*)-([\d.]*)$/);
    const show = (s: string) => (s && k === "price" ? num(Number(s)) : s);
    return m ? [show(m[1]), show(m[2])] : ["", ""];
  };
  const keys = q.get("keys") ?? "";
  const rooms = q.get("rooms") ?? "";
  const house = q.get("house") ?? "";
  const features = (q.get("adv") ?? "").split(",");
  return {
    keys: KEYS_OPTIONS.some((k) => k === keys) ? keys : "",
    rooms: ROOM_TYPES.some((t) => String(t.rooms) === rooms) ? rooms : "",
    openPlan: q.get("euro") === "1",
    house: HOUSES.some((h) => h.id === house) ? house : "",
    range: { floor: range("floor"), area: range("area"), price: range("price") },
    features: FEATURES.filter((x) => features.includes(slug(x))),
  };
}

export function Catalog() {
  const [f, setF] = useState<Filters>(NONE);
  const [sort, setSort] = useState<Sort>("price-asc");
  const [limit, setLimit] = useState(PAGE);
  const [more, setMore] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const loaded = useRef(false);

  // the page is static, so the filters in the address are read once it is in the browser
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!q.size) return;
    const next = fromQuery(q);
    const s = q.get("sort");
    /* eslint-disable react-hooks/set-state-in-effect -- the address bar is only known in the browser */
    setF(next);
    if (isSort(s)) setSort(s);
    if (next.openPlan || next.features.length || next.range.area.some(Boolean) || next.range.floor.some(Boolean)) setMore(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    const q = toQuery(f, sort);
    window.history.replaceState(null, "", q ? `?${q}` : window.location.pathname);
  }, [f, sort]);

  const results = useMemo(() => APARTMENTS.filter((a) => matches(a, f)).sort(SORTS[sort].fn), [f, sort]);
  const extra = Number(f.openPlan) + f.features.length + (["floor", "area"] as const).filter((k) => f.range[k].some(Boolean)).length;
  const active = extra + Number(!!f.keys) + Number(!!f.rooms) + Number(!!f.house) + Number(f.range.price.some(Boolean));

  const set = (patch: Partial<Filters>) => {
    setF((s) => ({ ...s, ...patch }));
    setLimit(PAGE);
  };
  const setRange = (k: RangeKey, i: 0 | 1, v: string) => {
    const pair: [string, string] = [...f.range[k]];
    pair[i] = k === "price" && digits(v) ? num(Number(digits(v))) : digits(v);
    set({ range: { ...f.range, [k]: pair } });
  };
  const reset = () => {
    setF(NONE);
    setLimit(PAGE);
  };

  const sizes = (
    <div role="group" aria-label="Size" className="flex flex-wrap gap-2">
      <button type="button" className="chip" aria-pressed={f.rooms === ""} onClick={() => set({ rooms: "" })}>
        Any size
      </button>
      {ROOM_TYPES.map((t) => (
        <button key={t.slug} type="button" className="chip" aria-pressed={f.rooms === String(t.rooms)} onClick={() => set({ rooms: String(t.rooms) })}>
          {t.short}
        </button>
      ))}
    </div>
  );
  // the same fields are rendered twice (beside the list, and in the sheet on phones), so their ids need a prefix
  const range = (id: string, k: RangeKey, label: string, hint: [string, string]) => (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="grid grid-cols-2 gap-2">
        {([0, 1] as const).map((i) => (
          <input key={i} id={`${id}-${k}-${i}`} className="field" inputMode="numeric" autoComplete="off" aria-label={`${label}, ${i ? "to" : "from"}`} placeholder={`${i ? "to" : "from"} ${hint[i]}`} value={f.range[k][i]} onChange={(e) => setRange(k, i, e.target.value)} />
        ))}
      </div>
    </fieldset>
  );
  const main = (id: string) => (
    <>
      {range(id, "price", "Price, £", [num(PRICE.min), num(PRICE.max)])}
      <Select id={`${id}-house`} label="House" value={f.house} onChange={(house) => set({ house })}>
        <option value="">Any house</option>
        {HOUSES.map((h) => (
          <option key={h.id} value={h.id}>
            House {h.id}, {h.floors} floors
          </option>
        ))}
      </Select>
      <Select id={`${id}-keys`} label="Keys no later than" value={f.keys} onChange={(keys) => set({ keys })}>
        <option value="">Any date</option>
        {KEYS_OPTIONS.map((k) => (
          <option key={k}>{k}</option>
        ))}
      </Select>
    </>
  );
  const rest = (id: string) => (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr]">
        {range(id, "area", "Area, m²", [String(minArea), String(maxArea)])}
        {range(id, "floor", "Floor", ["2", String(maxFloor)])}
        <label className="flex min-h-[52px] items-center gap-3 self-end font-semibold">
          <input type="checkbox" className="check" checked={f.openPlan} onChange={(e) => set({ openPlan: e.target.checked })} />
          Kitchen open to the living room
        </label>
      </div>
      <div role="group" aria-label="Features" className="mt-5 flex flex-wrap gap-2">
        {FEATURES.map((x) => (
          <button key={x} type="button" className="chip" aria-pressed={f.features.includes(x)} onClick={() => set({ features: f.features.includes(x) ? f.features.filter((y) => y !== x) : [...f.features, x] })}>
            {x}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div>
      {/* filters: beside the list on wide screens, in a sheet on phones */}
      <div className="max-md:hidden">
        {sizes}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
          {main("f")}
          <button type="button" className="btn btn-line !min-h-[52px]" aria-expanded={more} aria-controls="more-filters" onClick={() => setMore((x) => !x)}>
            {more ? "Fewer filters" : `More filters${extra ? ` (${extra})` : ""}`}
          </button>
        </div>
        <div id="more-filters" hidden={!more} className="mt-6">
          {rest("f")}
        </div>
      </div>
      <button type="button" className="btn btn-line w-full md:hidden" onClick={() => sheet.current?.showModal()}>
        <IconFilter size={22} />
        Filters{active ? ` (${active})` : ""}
      </button>
      <dialog ref={sheet} aria-labelledby="filters-title" className="m-0 h-dvh w-full bg-white p-0 md:!hidden">
        <div className="flex h-full flex-col">
          <div className="flex h-[62px] shrink-0 items-center justify-between border-b border-line px-5">
            <h2 id="filters-title" className="t-h3">
              Filters
            </h2>
            <button type="button" aria-label="Close the filters" onClick={() => sheet.current?.close()} className="btn-icon -mr-2.5">
              <IconClose size={26} />
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 py-6">
            {sizes}
            {main("s")}
            <div>{rest("s")}</div>
          </div>
          <div className="flex shrink-0 gap-2 border-t border-line px-5 py-3">
            <button type="button" className="btn btn-line" onClick={reset} disabled={!active}>
              Clear
            </button>
            <button type="button" className="btn btn-solid flex-1" onClick={() => sheet.current?.close()}>
              Show {plural(results.length, "home")}
            </button>
          </div>
        </div>
      </dialog>

      {/* result line */}
      <div className="mb-8 mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-t border-line pt-6 md:mb-10 md:mt-10">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <h2 className="t-h3" aria-live="polite">
            {results.length ? `${plural(results.length, "home")}${active ? " found" : ""}` : "No homes match"}
          </h2>
          {active > 0 && (
            <button type="button" className="link min-h-11 font-semibold max-md:hidden" onClick={reset}>
              Clear the filters
            </button>
          )}
          <Link href="/prices" className="link flex min-h-11 items-center">
            Show as a price list
          </Link>
        </div>
        <Select id="sort" label="Order" inline value={sort} onChange={(v) => isSort(v) && setSort(v)}>
          {Object.entries(SORTS).map(([k, s]) => (
            <option key={k} value={k}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      {results.length === 0 ? (
        <div className="py-10">
          <p className="t-lead max-w-[46ch]">Widen the price or the area, or drop one of the features. You can also ask us: some homes come back after a reservation ends.</p>
          <button type="button" className="btn btn-solid mt-6" onClick={reset}>
            Clear the filters
          </button>
        </div>
      ) : (
        // the scale comes from the whole result, so it does not jump when more homes are shown
        <HomeList homes={results.slice(0, limit)} widest={widestOf(results)} eager={3} />
      )}

      {results.length > limit && (
        <button type="button" className="btn btn-line mt-14" onClick={() => setLimit((l) => l + PAGE)}>
          Show {Math.min(PAGE, results.length - limit)} more of {results.length}
        </button>
      )}
    </div>
  );
}

function Select({ id, label, value, onChange, children, inline }: { id: string; label: string; value: string; onChange: (v: string) => void; children: ReactNode; inline?: boolean }) {
  return (
    <div className={inline ? "flex items-center gap-3 max-md:w-full" : undefined}>
      <label htmlFor={id} className={inline ? "font-semibold" : "label"}>
        {label}
      </label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

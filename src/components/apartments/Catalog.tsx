"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ADVANTAGES,
  pricePerM2,
  APARTMENTS,
  HOUSES,
  KEYS_OPTIONS,
  maxArea,
  maxFloor,
  maxPrice,
  minArea,
  minPrice,
  type Advantage,
  type Apartment,
} from "@/lib/apartments";
import { ApartmentCard } from "./ApartmentCard";
import { IconClose, IconQuestion } from "@/components/ui/Icons";
import { cx, num } from "@/lib/format";

type Filters = {
  keys: string; // "" = any
  rooms: string; // "" | "0" | "2" | "3" | "4"
  euro: boolean;
  house: string;
  floorFrom: string;
  floorTo: string;
  areaFrom: string;
  areaTo: string;
  priceFrom: string;
  priceTo: string;
  advantages: Advantage[];
};

const priceFloor = Math.floor(minPrice / 1000) * 1000;
const priceCeil = Math.ceil(maxPrice / 1000) * 1000;

const DEFAULTS: Filters = {
  keys: "",
  rooms: "",
  euro: false,
  house: "",
  floorFrom: "1",
  floorTo: String(maxFloor),
  areaFrom: String(minArea),
  areaTo: String(maxArea),
  priceFrom: num(priceFloor),
  priceTo: num(priceCeil),
  advantages: [],
};

const toNum = (s: string, fallback: number) => {
  const n = Number(s.replace(/[^\d.]/g, ""));
  return s.trim() === "" || Number.isNaN(n) ? fallback : n;
};

function apply(f: Filters, list: Apartment[]) {
  const keysIdx = f.keys ? KEYS_OPTIONS.indexOf(f.keys as (typeof KEYS_OPTIONS)[number]) : -1;
  const fl = [toNum(f.floorFrom, 0), toNum(f.floorTo, 999)];
  const ar = [toNum(f.areaFrom, 0), toNum(f.areaTo, 9999)];
  const pr = [toNum(f.priceFrom, 0), toNum(f.priceTo, Infinity)];
  return list.filter(
    (a) =>
      (keysIdx < 0 || KEYS_OPTIONS.indexOf(a.keys as (typeof KEYS_OPTIONS)[number]) <= keysIdx) &&
      (f.rooms === "" || a.rooms === Number(f.rooms)) &&
      (!f.euro || a.euro) &&
      (f.house === "" || a.house === f.house) &&
      a.floor >= fl[0] &&
      a.floor <= fl[1] &&
      a.area >= ar[0] &&
      a.area <= ar[1] &&
      a.price >= pr[0] &&
      a.price <= pr[1] &&
      f.advantages.every((adv) => a.advantages.includes(adv)),
  );
}

function countActive(f: Filters) {
  let n = 0;
  (["keys", "rooms", "house", "floorFrom", "floorTo", "areaFrom", "areaTo", "priceFrom", "priceTo"] as const).forEach(
    (k) => f[k] !== DEFAULTS[k] && n++,
  );
  if (f.euro) n++;
  return n + f.advantages.length;
}

const PAGE = 12;

const SORTS = [
  { key: "price-asc", label: "Price: low to high", fn: (a: Apartment, b: Apartment) => a.price - b.price },
  { key: "price-desc", label: "Price: high to low", fn: (a: Apartment, b: Apartment) => b.price - a.price },
  { key: "ppm-asc", label: "Price per m²", fn: (a: Apartment, b: Apartment) => pricePerM2(a) - pricePerM2(b) },
  { key: "area-desc", label: "Area: largest first", fn: (a: Apartment, b: Apartment) => b.area - a.area },
  { key: "area-asc", label: "Area: smallest first", fn: (a: Apartment, b: Apartment) => a.area - b.area },
  { key: "floor-desc", label: "Floor: highest first", fn: (a: Apartment, b: Apartment) => b.floor - a.floor },
] as const;
type SortKey = (typeof SORTS)[number]["key"] | "";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const digits = (s: string) => s.replace(/[^\d.]/g, "");

/** filters ⇄ query string, so a filtered list can be shared or bookmarked */
function toQuery(f: Filters, sort: SortKey) {
  const q = new URLSearchParams();
  if (f.keys) q.set("keys", f.keys);
  if (f.rooms) q.set("rooms", f.rooms);
  if (f.euro) q.set("euro", "1");
  if (f.house) q.set("house", f.house);
  const range = (name: string, a: keyof Filters, b: keyof Filters) => {
    if (f[a] !== DEFAULTS[a] || f[b] !== DEFAULTS[b]) q.set(name, `${digits(String(f[a]))}-${digits(String(f[b]))}`);
  };
  range("floor", "floorFrom", "floorTo");
  range("area", "areaFrom", "areaTo");
  range("price", "priceFrom", "priceTo");
  if (f.advantages.length) q.set("adv", f.advantages.map(slug).join(","));
  if (sort) q.set("sort", sort);
  return q.toString();
}

function fromQuery(q: URLSearchParams): { f: Partial<Filters>; sort: SortKey } {
  const f: Partial<Filters> = {};
  const keys = q.get("keys");
  if (keys && (KEYS_OPTIONS as readonly string[]).includes(keys)) f.keys = keys;
  const rooms = q.get("rooms");
  if (rooms && ["0", "2", "3", "4"].includes(rooms)) f.rooms = rooms;
  if (q.get("euro") === "1") f.euro = true;
  const house = q.get("house");
  if (house && HOUSES.some((h) => h.id === house)) f.house = house;
  const range = (name: string, a: "floorFrom" | "areaFrom" | "priceFrom", b: "floorTo" | "areaTo" | "priceTo", fmt = (v: string) => v) => {
    const m = q.get(name)?.match(/^([\d.]+)-([\d.]+)$/);
    if (m) {
      f[a] = fmt(m[1]);
      f[b] = fmt(m[2]);
    }
  };
  range("floor", "floorFrom", "floorTo");
  range("area", "areaFrom", "areaTo");
  range("price", "priceFrom", "priceTo", (v) => num(Number(v)));
  const adv = q.get("adv");
  if (adv) f.advantages = ADVANTAGES.filter((a) => adv.split(",").includes(slug(a)));
  const sort = q.get("sort") ?? "";
  return { f, sort: SORTS.some((s) => s.key === sort) ? (sort as SortKey) : "" };
}

export function Catalog({
  source = APARTMENTS,
  emptyText,
  syncUrl = true,
}: {
  source?: Apartment[];
  emptyText?: string;
  /** keep filters in the address bar (only on the main catalogue) */
  syncUrl?: boolean;
}) {
  const oneHouse = new Set(source.map((a) => a.house)).size === 1;
  const [f, setF] = useState<Filters>(DEFAULTS);
  const [sort, setSort] = useState<SortKey>("");
  const [limit, setLimit] = useState(PAGE);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const skipWrite = useRef(true);

  // read filters from the URL once, e.g. /apartments?house=3&rooms=2&sort=price-asc
  useEffect(() => {
    if (!syncUrl) return;
    const parsed = fromQuery(new URLSearchParams(window.location.search));
    if (Object.keys(parsed.f).length || parsed.sort) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with the URL once on mount
      setF((s) => ({ ...s, ...parsed.f }));
      setSort(parsed.sort);
    }
  }, [syncUrl]);

  // …and write them back on every change
  useEffect(() => {
    if (!syncUrl) return;
    if (skipWrite.current) {
      skipWrite.current = false;
      return;
    }
    const qs = toQuery(f, sort);
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [f, sort, syncUrl]);

  const results = useMemo(() => {
    const list = apply(f, source);
    const s = SORTS.find((x) => x.key === sort);
    return s ? [...list].sort(s.fn) : list;
  }, [f, source, sort]);
  const active = countActive(f);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    setLimit(PAGE);
  };
  const toggleAdv = (adv: Advantage) =>
    set("advantages", f.advantages.includes(adv) ? f.advantages.filter((a) => a !== adv) : [...f.advantages, adv]);
  const reset = () => {
    setF(DEFAULTS);
    setSort("");
    setLimit(PAGE);
  };

  const fields = (
    <>
      <Field label="Keys to">
        <select className="select-bare" value={f.keys} onChange={(e) => set("keys", e.target.value)} aria-label="Keys to">
          <option value="">Any</option>
          {KEYS_OPTIONS.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Number of rooms">
        <div className="flex items-center gap-5">
          <select className="select-bare" value={f.rooms} onChange={(e) => set("rooms", e.target.value)} aria-label="Number of rooms">
            <option value="">Any</option>
            <option value="0">Studio</option>
            <option value="2">2 rooms · 1 bed</option>
            <option value="3">3 rooms · 2 bed</option>
            <option value="4">4 rooms · 3 bed</option>
          </select>
          <label className="t-ui flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={f.euro}
              onChange={(e) => set("euro", e.target.checked)}
              className="h-3.5 w-3.5 accent-ink"
            />
            Euro
            <span title="Euro layout: kitchen and living room are combined into one space" className="text-ash-40">
              <IconQuestion size={14} />
            </span>
          </label>
        </div>
      </Field>
      {!oneHouse && <Field label="House">
        <select className="select-bare" value={f.house} onChange={(e) => set("house", e.target.value)} aria-label="House">
          <option value="">Any</option>
          {HOUSES.map((h) => (
            <option key={h.id} value={h.id}>
              House {h.id}
            </option>
          ))}
        </select>
      </Field>}
      <Range label="Floor" from={["From", f.floorFrom, (v) => set("floorFrom", v)]} to={["To", f.floorTo, (v) => set("floorTo", v)]} />
      <Range
        label="Area"
        unit="m²"
        from={["From", f.areaFrom, (v) => set("areaFrom", v)]}
        to={["To", f.areaTo, (v) => set("areaTo", v)]}
      />
      <Range
        label="Price"
        prefix="£"
        from={["From", f.priceFrom, (v) => set("priceFrom", v)]}
        to={["To", f.priceTo, (v) => set("priceTo", v)]}
      />
    </>
  );

  const chips = (
    <ul className="flex flex-wrap gap-1">
      {ADVANTAGES.map((adv) => (
        <li key={adv}>
          <button type="button" className="chip-toggle" aria-pressed={f.advantages.includes(adv)} onClick={() => toggleAdv(adv)}>
            {adv}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {/* desktop / tablet filters */}
      <div className="hidden md:block">
        <div className="grid grid-cols-3 gap-x-4 gap-y-6 border-b border-ash-12 pb-5 xl:grid-cols-[repeat(3,minmax(0,1fr))_repeat(3,minmax(0,1.15fr))]">
          {fields}
        </div>
        <div className="mt-5 border-b border-ash-12 pb-5">
          <p className="t-label mb-3">Advantages</p>
          {chips}
        </div>
      </div>

      {/* mobile: filters button + sheet */}
      <button
        type="button"
        onClick={() => sheetRef.current?.showModal()}
        className="btn btn-solid w-full md:hidden"
      >
        Filters <span className="text-white/50">{active}</span>
      </button>
      <dialog
        ref={sheetRef}
        aria-label="Filters"
        className="m-0 h-dvh w-full max-w-full bg-white p-0 text-ink md:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 pb-2 pt-5">
            <p className="text-[24px] font-light tracking-[-0.04em]">Filters</p>
            <button
              type="button"
              aria-label="Close filters"
              onClick={() => sheetRef.current?.close()}
              className="btn btn-line btn-icon !h-9 !w-9"
            >
              <IconClose size={16} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-ash-12 py-5">{fields}</div>
            <div className="py-5">
              <p className="t-label mb-3">Advantages</p>
              {chips}
            </div>
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-2 border-t border-ash-12 p-4">
            <button type="button" className="btn btn-line" onClick={reset}>
              Reset
            </button>
            <button type="button" className="btn btn-solid" onClick={() => sheetRef.current?.close()}>
              Show {results.length} apartments
            </button>
          </div>
        </div>
      </dialog>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={reset}
          disabled={!active}
          className="group flex items-center gap-2 text-[12px] text-ash-40 transition-colors enabled:hover:text-ink disabled:opacity-50"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-ash-25 group-enabled:group-hover:border-ink">
            <IconClose size={10} />
          </span>
          Reset filter
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-ash-12 pb-4">
        <p className="t-ui" aria-live="polite">
          {results.length} {results.length === 1 ? "apartment" : "apartments"} found
        </p>
        <label className="flex items-center gap-3">
          <span className="t-label">Sort</span>
          <select className="select-bare" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort apartments">
            <option value="">Recommended</option>
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-16">
          <p className="t-h3">{emptyText ?? "Nothing matches these filters"}</p>
          {active > 0 && (
            <button type="button" className="btn btn-line btn-sm" onClick={reset}>
              Reset filter
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-y-14">
          {results.slice(0, limit).map((a, i) => (
            <li key={a.id} className="animate-[rise-in_.6s_var(--ease-soft)_both]" style={{ animationDelay: `${(i % PAGE) * 40}ms` }}>
              <ApartmentCard a={a} priority={i < 4} />
            </li>
          ))}
        </ul>
      )}

      {results.length > limit && (
        <div className="mt-12 border-b border-ash-12 pb-4">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="t-ui flex items-center gap-2 hover:opacity-60">
            Show {Math.min(PAGE, results.length - limit)} more of {results.length}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("flex flex-col items-start gap-3", className)}>
      <span className="t-label">{label}</span>
      {children}
    </div>
  );
}

type Part = [string, string, (v: string) => void];
function Range({ label, from, to, unit, prefix }: { label: string; from: Part; to: Part; unit?: string; prefix?: string }) {
  const input = ([word, value, onChange]: Part) => (
    <label className="u-field">
      <span>{word}</span>
      {prefix && <span className="-mr-[0.6ch]">{prefix}</span>}
      <input
        inputMode="numeric"
        value={value}
        aria-label={`${label} ${word.toLowerCase()}`}
        onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))}
        onFocus={(e) => e.currentTarget.select()}
        size={Math.max(2, value.length)}
      />
      {unit && <span>{unit}</span>}
    </label>
  );
  return (
    <Field label={label}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {input(from)}
        <span className="h-3 w-px bg-ash-25" aria-hidden />
        {input(to)}
      </div>
    </Field>
  );
}

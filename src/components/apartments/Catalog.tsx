"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ADVANTAGES,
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

export function Catalog({ source = APARTMENTS, emptyText }: { source?: Apartment[]; emptyText?: string }) {
  const [f, setF] = useState<Filters>(DEFAULTS);
  const [limit, setLimit] = useState(PAGE);
  const sheetRef = useRef<HTMLDialogElement>(null);

  // deep link from the general plan: /apartments?house=3
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const house = q.get("house");
    const rooms = q.get("rooms");
    if (house || rooms) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with the URL once on mount
      setF((s) => ({ ...s, house: house ?? s.house, rooms: rooms ?? s.rooms }));
    }
  }, []);

  const results = useMemo(() => apply(f, source), [f, source]);
  const active = countActive(f);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    setLimit(PAGE);
  };
  const toggleAdv = (adv: Advantage) =>
    set("advantages", f.advantages.includes(adv) ? f.advantages.filter((a) => a !== adv) : [...f.advantages, adv]);
  const reset = () => {
    setF(DEFAULTS);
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
            <option value="2">2 rooms</option>
            <option value="3">3 rooms</option>
            <option value="4">4 rooms</option>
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
      <Field label="House">
        <select className="select-bare" value={f.house} onChange={(e) => set("house", e.target.value)} aria-label="House">
          <option value="">Any</option>
          {HOUSES.map((h) => (
            <option key={h.id} value={h.id}>
              House {h.id}
            </option>
          ))}
        </select>
      </Field>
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

      <p className="t-ui mt-4 border-b border-ash-12 pb-4" aria-live="polite">
        {results.length} {results.length === 1 ? "apartment" : "apartments"} found
      </p>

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

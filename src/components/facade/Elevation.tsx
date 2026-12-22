"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { PlanImage } from "@/components/plan/PlanImage";
import { APARTMENTS, FROM_THE_LAKE, ROOM_TYPES, getHouse, maxPrice, minPrice, nameOf, titleOf, type Apartment } from "@/lib/apartments";
import { ROW, houseX, rowScene, windowLink, windowOf } from "@/lib/facade";
import { cx, money, plural } from "@/lib/format";

const HOUSES = FROM_THE_LAKE.map((id, i) => ({
  ...getHouse(id)!,
  x: houseX(i),
  homes: APARTMENTS.filter((a) => a.house === id),
}));
/**
 * The drawing is one piece of markup: 125 windows as React elements would keep a phone busy when the
 * page starts. The lights come on in a scattered but fixed order.
 */
const SCENE = { __html: rowScene(APARTMENTS, (a) => windowLink(a, (APARTMENTS.indexOf(a) * 37) % APARTMENTS.length)) };
const homeOf = (link: Element) => APARTMENTS.find((a) => a.id === Number(link.getAttribute("data-id")));

const STEP = 5000;
const LOW = Math.ceil(minPrice / STEP) * STEP;
const HIGH = Math.ceil(maxPrice / STEP) * STEP;

/** the white line around the window whose card is open */
function Frame({ a }: { a: Apartment }) {
  const w = windowOf(a);
  const x = HOUSES.find((h) => h.id === a.house)!.x;
  return <rect x={x + w.x - 1.5} y={ROW.ground + w.y - 1.5} width={w.w + 3} height={w.h + 3} fill="none" stroke="#fff" strokeWidth={1.5} pointerEvents="none" />;
}

type Tip = { a: Apartment; x: number; y: number; below: boolean; touch: boolean };

/**
 * All six houses in a row. Each lit window is a home for sale; choosing a size or a budget turns
 * the others off. The drawing is hidden from assistive technology because the same homes are
 * linked under it: every house, the filtered catalogue and the price list.
 */
export function Elevation() {
  const id = useId();
  const router = useRouter();
  const [rooms, setRooms] = useState<number | null>(null);
  const [budget, setBudget] = useState(HIGH);
  const [tip, setTip] = useState<Tip | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const lastPointer = useRef("mouse");

  const on = useCallback((a: Apartment) => (rooms === null || a.rooms === rooms) && a.price <= budget, [rooms, budget]);
  const matches = useMemo(() => APARTMENTS.filter(on), [on]);
  const filtered = rooms !== null || budget < HIGH;

  // The windows are not React elements, so the filter turns them off directly.
  useEffect(() => {
    svg.current?.querySelectorAll("a[data-id]").forEach((link) => link.toggleAttribute("data-off", !on(homeOf(link)!)));
  }, [on]);

  // On phones the row is a strip that starts with the lake: open it on the first house, in line with the text.
  useEffect(() => {
    const el = strip.current;
    const first = el?.querySelector("li");
    if (!el || !first || el.clientWidth >= 768) return;
    el.scrollLeft += first.getBoundingClientRect().left - el.getBoundingClientRect().left - 20;
  }, []);

  // Lights come on once, when the row first scrolls into view. Without JavaScript, with reduced
  // motion, or when the row is already visible, they are simply on.
  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.lights = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.lights = "on";
        io.disconnect();
      },
      // measured from the bottom of the screen: on phones the drawing is five screens wide, so a share of it would never be in view
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.lights;
    };
  }, []);

  const show = (target: EventTarget | null, touch: boolean) => {
    const link = (target as Element | null)?.closest?.("a[data-id]");
    const box = frame.current?.getBoundingClientRect();
    if (!link || !box) return setTip(null);
    const a = homeOf(link)!;
    const r = link.getBoundingClientRect();
    const half = Math.min(150, box.width / 2 - 8);
    const x = Math.min(box.width - half - 8, Math.max(half + 8, r.left - box.left + r.width / 2));
    const below = r.top < 210;
    setTip({ a, x, y: below ? r.bottom - box.top + 6 : r.top - box.top - 6, below, touch });
  };
  const onPointerDown = (e: PointerEvent) => {
    lastPointer.current = e.pointerType;
  };
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element).closest("a[data-id]");
    if (!link) return setTip(null);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (lastPointer.current === "mouse") router.push(link.getAttribute("href")!);
    else show(e.target, true); // on touch the first tap shows the home, its card has the link
  };

  const query = new URLSearchParams();
  if (rooms !== null) query.set("rooms", String(rooms));
  if (budget < HIGH) query.set("price", `${Math.floor(minPrice / 1000) * 1000}-${budget}`);
  const list = `/apartments${filtered ? `?${query}` : ""}`;

  return (
    <div>
      <div className="wrap flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-end">
        <div role="group" aria-label="Size" className="flex flex-wrap gap-2 lg:shrink-0">
          <button type="button" className="chip" aria-pressed={rooms === null} onClick={() => setRooms(null)}>
            Any size
          </button>
          {ROOM_TYPES.map((t) => (
            <button key={t.slug} type="button" className="chip" aria-pressed={rooms === t.rooms} onClick={() => setRooms(t.rooms)}>
              {t.short}
            </button>
          ))}
        </div>
        <div className="w-full max-w-[420px] lg:max-w-[340px]">
          <label htmlFor={`${id}-budget`} className="flex items-baseline justify-between gap-4 text-[16px] font-semibold leading-tight">
            Budget
            <span className="t-fig text-[18px]">{budget < HIGH ? `Up to ${money(budget)}` : "Any"}</span>
          </label>
          <input
            id={`${id}-budget`}
            type="range"
            className="range"
            min={LOW}
            max={HIGH}
            step={STEP}
            value={budget}
            aria-valuetext={budget < HIGH ? `up to ${money(budget)}` : "any budget"}
            onChange={(e) => setBudget(Number(e.target.value))}
            style={{ ["--fill" as string]: `${((budget - LOW) / (HIGH - LOW)) * 100}%` }}
          />
        </div>
      </div>

      <div ref={frame} className="relative mt-4 overflow-hidden">
        <div ref={strip} className="no-scrollbar overflow-x-auto overscroll-x-contain max-md:snap-x max-md:snap-proximity max-md:scroll-pl-5 lg:overflow-visible" onScroll={() => tip && setTip(null)}>
          <div className="mx-auto w-[2180px] max-w-[1536px] max-md:max-w-none md:w-[1440px] lg:w-full">
            <svg
              ref={svg}
              viewBox={`0 ${ROW.top} ${ROW.width} ${ROW.ground - ROW.top}`}
              aria-hidden="true"
              className="block w-full overflow-hidden lg:overflow-visible"
              onPointerDown={onPointerDown}
              onPointerOver={(e) => e.pointerType === "mouse" && show(e.target, false)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setTip(null)}
              onClick={onClick}
            >
              <g dangerouslySetInnerHTML={SCENE} />
              {tip && <Frame a={tip.a} />}
            </svg>

            <div className="relative">
              <div className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-lake max-lg:left-0 max-lg:w-full max-lg:translate-x-0" aria-hidden />
              <ul className="on-dark relative grid text-white" style={{ marginLeft: `${(ROW.x0 / ROW.width) * 100}%`, gridTemplateColumns: `repeat(6, ${(ROW.step / (ROW.width - ROW.x0)) * 100}%)` }}>
                {HOUSES.map((h) => {
                  const n = h.homes.filter(on).length;
                  return (
                    <li key={h.id} className="snap-start">
                      <Link href={`/houses/${h.id}`} className="group block pb-7 pr-3 pt-5">
                        <span className="t-h3 block underline decoration-white/40 decoration-[1.5px] underline-offset-[0.24em] group-hover:decoration-white">House {h.id}</span>
                        <span className="t-small mt-1.5 block text-foam">
                          {h.floors} floors
                          <br />
                          {filtered ? `${n} of ${h.homes.length} homes lit` : `${h.homes.length} homes for sale`}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {tip && (
          <div
            className={cx("absolute z-20 w-[300px] max-w-[calc(100%-16px)] animate-[float-in_140ms_var(--ease-out)] rounded-[16px] bg-white p-4 shadow-float", !tip.touch && "pointer-events-none")}
            style={{ left: tip.x, top: tip.y, translate: tip.below ? "-50% 0" : "-50% -100%" }}
          >
            <div className="flex items-center gap-4">
              <PlanImage layout={tip.a.layout} alt="" className="h-[88px] w-[88px] shrink-0 object-contain" eager />
              <div className="min-w-0 leading-snug">
                <p className="t-fig text-[20px]">{money(tip.a.price)}</p>
                <p className="t-small mt-1">
                  {titleOf(tip.a)}
                  <br />
                  {nameOf(tip.a)}, floor {tip.a.floor}
                </p>
              </div>
            </div>
            {tip.touch && (
              <Link href={`/apartments/${tip.a.id}`} className="btn btn-solid btn-sm mt-3 w-full">
                See {nameOf(tip.a).toLowerCase()}
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="on-dark bg-lake pb-10 text-white md:pb-14">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="t-lead" aria-live="polite">
            {!filtered && `${plural(APARTMENTS.length, "home")} for sale, from ${money(minPrice)}.`}
            {filtered && matches.length > 0 && `${plural(matches.length, "light")} still on, from ${money(Math.min(...matches.map((a) => a.price)))}.`}
            {filtered && !matches.length && "No light is left on. Try a higher budget or another size."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={list} className="btn btn-lamp">
              {filtered && matches.length ? `See ${matches.length === 1 ? "this home" : `these ${matches.length} homes`}` : `See all ${APARTMENTS.length} homes`}
            </Link>
            <Link href="/prices" className="btn btn-line">
              Price list
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

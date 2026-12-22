/**
 * The six houses as drawings. One bay is 16 units wide, one floor 22 units tall, the ground floor 27.
 * Every lit window is a home from the catalogue: its floor is real, its column comes from bayOf().
 *
 * Everything here returns SVG strings, so the same drawing works in React, in the social images
 * and on the 404 page. A house is drawn with its bottom left corner at 0,0 (up is negative y).
 */
import { FROM_THE_LAKE, bayOf, getHouse, type Apartment } from "./apartments";

export const BAY = 16;
export const FLOOR = 22;
export const BASE = 27;
export const PAD = 10;
export const BAYS = 10;
/** width of a house without its side wall (12 more) */
export const HOUSE_W = PAD * 2 + BAYS * BAY;
export const houseHeight = (floors: number) => BASE + (floors - 1) * FLOOR + 8;
/** the highest thing on the roof */
export const ROOF = 24;

type Look = {
  body: string;
  shade: string;
  pane: string;
  base: string;
  /** columns of glazed loggias */
  strips: number[];
  /** columns with a balcony in front of the window */
  balconies: number[];
  /** a brick course at every floor */
  courses?: boolean;
};

/** colours: docs/TASARIM.md; a lit window has at least 3:1 on every wall */
export const LOOK: Record<string, Look> = {
  "1": { body: "#617480", shade: "#4E5F69", pane: "#32424B", base: "#8A7468", strips: [4, 5], balconies: [1, 8] },
  "2": { body: "#647782", shade: "#52646E", pane: "#384850", base: "#8A7468", strips: [4, 5], balconies: [1, 8] },
  "3": { body: "#47695A", shade: "#375346", pane: "#25392F", base: "#75655A", strips: [2, 7], balconies: [] },
  "4": { body: "#776F78", shade: "#625B63", pane: "#443E46", base: "#75655A", strips: [0, 9], balconies: [3, 6] },
  "5": { body: "#8F4438", shade: "#74352B", pane: "#4E221C", base: "#6B4A40", strips: [], balconies: [0, 2, 4, 5, 7, 9], courses: true },
  "6": { body: "#7D6A5C", shade: "#66564A", pane: "#43372E", base: "#A08D7E", strips: [3, 6], balconies: [0, 9] },
};

/** where the window of a floor and column is */
export function windowAt(house: string, floor: number, bay: number) {
  const look = LOOK[house];
  const strip = look.strips.includes(bay);
  return {
    x: PAD + bay * BAY + (strip ? 2.5 : 3.5),
    y: -BASE - (floor - 1) * FLOOR + (strip ? 3 : 4),
    w: strip ? 11 : 9,
    h: strip ? 17 : 13,
    balcony: look.balconies.includes(bay),
  };
}
export const windowOf = (a: Pick<Apartment, "id" | "house" | "floor">) => windowAt(a.house, a.floor, bayOf(a));

const box = (x: number, y: number, w: number, h: number, fill: string, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;

/** a whole house with all its windows dark */
export function houseMarkup(id: string, floors: number) {
  const k = LOOK[id];
  const H = houseHeight(floors);
  const top = -H;
  let o = `<path d="M${HOUSE_W} ${top + 5}l12 6V0h-12z" fill="${k.shade}"/>`;
  o += box(HOUSE_W * 0.34, top - 13, HOUSE_W * 0.26, 13, k.shade) + box(HOUSE_W * 0.4, top - 18, 5, 6, k.shade) + box(HOUSE_W * 0.5, top - 20, 4, 8, k.shade) + box(HOUSE_W * 0.75, top - 22, 1.2, 22, k.shade);
  o += box(0, top, HOUSE_W, H, k.body) + box(-2, top - 3, HOUSE_W + 4, 4, k.shade);
  for (const b of k.strips) o += box(PAD + b * BAY + 1.5, top + 5, 13, H - BASE - 7, k.pane, ' opacity=".55"');
  if (k.courses) for (let f = 2; f <= floors; f++) o += box(0, -BASE - (f - 1) * FLOOR - 1, HOUSE_W, 1, k.shade);

  let panes = "";
  let baskets = "";
  for (let f = 2; f <= floors; f++)
    for (let b = 0; b < BAYS; b++) {
      const w = windowAt(id, f, b);
      panes += `M${w.x} ${w.y}h${w.w}v${w.h}h-${w.w}z`;
      if (w.balcony) baskets += `M${w.x - 2} ${w.y + w.h - 4}h${w.w + 4}v5h-${w.w + 4}z`;
    }
  o += `<path d="${panes}" fill="${k.pane}"/>` + (baskets && `<path d="${baskets}" fill="${k.shade}"/>`);

  // ground floor: shops and the front door
  o += box(0, -BASE, HOUSE_W, BASE, k.base) + box(0, -BASE, HOUSE_W, 2, "#EADBD2", ' opacity=".5"');
  o += `<path d="M8-19h34v15h-34zM47-19h34v15h-34zM104-19h34v15h-34zM143-19h29v15h-29z" fill="#BFD0CF" opacity=".55"/>` + box(86, -21, 13, 21, "#1B333A");
  return o;
}

/** the part of a house that is not built yet: an outline with floor lines */
export function houseOutline(floors: number, color: string) {
  const top = -houseHeight(floors);
  let d = `M.5 0V${top}H${HOUSE_W - 0.5}V0`;
  for (let f = 2; f <= floors; f++) d += `M.5 ${-BASE - (f - 2) * FLOOR}h${HOUSE_W - 1}`;
  return `<path d="${d}" fill="none" stroke="${color}" vector-effect="non-scaling-stroke"/>`;
}

const LIT = "#FCC97E";
const MULLION = "#B9813B";
const BASKET = "#22333A";

/** a lit window */
export function litMarkup(a: Pick<Apartment, "id" | "house" | "floor">) {
  const w = windowOf(a);
  return (
    box(w.x, w.y, w.w, w.h, LIT) +
    box(w.x + w.w / 2 - 0.4, w.y, 0.8, w.h, MULLION) +
    (w.balcony ? box(w.x - 2, w.y + w.h - 4, w.w + 4, 5, BASKET) : "")
  );
}

/**
 * A lit window that opens the page of its home; the transparent rect makes the whole bay clickable.
 * It is a shortcut for the pointer: the drawing around it is hidden from screen readers and the
 * keyboard, because every page with one also lists the same homes as text links.
 * `turn` is its place in the order in which the lights come on.
 */
export function windowLink(a: Pick<Apartment, "id" | "house" | "floor">, turn?: number) {
  const w = windowOf(a);
  const bay = box(w.x + w.w / 2 - BAY / 2, w.y + w.h / 2 - FLOOR / 2, BAY, FLOOR, "transparent");
  return `<a href="/apartments/${a.id}" data-id="${a.id}" tabindex="-1" class="home-window"${turn === undefined ? "" : ` style="--i:${turn}"`}>${bay}${litMarkup(a)}</a>`;
}

/* ------------------------------------------------------------------ */
/*  The whole row, 1440 units wide, from the lake to the boulevard      */
/* ------------------------------------------------------------------ */

export const ROW = { width: 1440, ground: 430, x0: 168, step: 207, top: 84 };
export const houseX = (index: number) => ROW.x0 + index * ROW.step;

const G = ROW.ground;
const round = (x: number, s: number) => box(x - 1, G - s, 2, s, "#0C2A30") + `<ellipse cx="${x}" cy="${G - s * 1.45}" rx="${s * 0.62}" ry="${s * 0.86}" fill="#24504C"/>`;
const pine = (x: number, s: number) =>
  `<path d="M${x} ${G - s * 2.6}l${s * 0.62} ${s * 1.1}h-${s * 0.28}l${s * 0.42} ${s * 0.95}h-${s * 1.52}l${s * 0.42}-${s * 0.95}h-${s * 0.28}z" fill="#1D4440"/>` + box(x - 1, G - s * 0.6, 2, s * 0.6, "#0C2A30");

/** hills and the lake, behind the houses; drawn far beyond the frame for wide screens */
const LANDSCAPE =
  `<path d="M-1400 322C-1000 300-900 270-700 330-400 280-200 300 0 318s240-52 430-40 280 42 470 18 300-30 540 6 400 30 740 10 500-20 700 0v120H-1400z" fill="#E6B9AC"/>` +
  `<path d="M-1400 380C-1100 350-900 390-700 372-300 350 0 384 210 366s360-30 560-6 420 16 670-4 420 0 740 10 500 0 700 6v60H-1400z" fill="#CF9C93"/>` +
  `<path d="M-1400 404H118c14 0 20 10 34 26H-1400z" fill="#8DB7B6"/>` +
  `<path d="M10 412h46M70 418h30M-60 420h50M-260 414h70M-420 421h60" stroke="#C6DEDC" stroke-width="1.6" stroke-linecap="round"/>` +
  `<path d="M40 409l4 6h22l5-6z" fill="#0C2A30"/><path d="M55 407V376l14 27z" fill="#F7E9E2"/><path d="M53 407V384l-9 20z" fill="#EED7CC"/>`;

/** trees between the houses, in front of them */
const TREES =
  pine(138, 11) + pine(152, 15) + pine(160, 9) + round(361, 13) + round(371, 9) + round(567, 12) + round(576, 15) + pine(776, 10) + round(785, 14) + round(981, 13) + round(990, 9) + round(1190, 12) + round(1198, 8) + round(1400, 17) + round(1416, 12) + round(1432, 18) + round(1470, 14) + round(1520, 18) + round(1580, 13) + round(1640, 17) + round(1720, 14) + round(1800, 18);

/** the landscape with the six houses in their places, each drawn by `draw` */
export const inRow = (draw: (id: string, floors: number) => string) =>
  LANDSCAPE + FROM_THE_LAKE.map((id, i) => `<g transform="translate(${houseX(i)} ${ROW.ground})">${draw(id, getHouse(id)!.floors)}</g>`).join("") + TREES;

/** the six houses in a row; homes that are not in `lit` stay dark. `draw` is litMarkup or windowLink. */
export const rowScene = (lit: Apartment[], draw: (a: Apartment) => string = litMarkup) =>
  inRow(
    (id, floors) =>
      houseMarkup(id, floors) +
      lit
        .filter((a) => a.house === id)
        .map((a) => draw(a))
        .join(""),
  );

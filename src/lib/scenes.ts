/**
 * Scenes put together from the houses in lib/facade.ts. Like the houses they are SVG strings,
 * so a page and its social image show the same drawing.
 */
import { FROM_THE_LAKE, HOUSE_PROGRESS, byHouse, getHouse, type Apartment } from "./apartments";
import { HOUSE_W, LANDSCAPE, ROOF, ROW, TREES, houseHeight, houseMarkup, houseOutline, houseX, litMarkup } from "./facade";

const inRow = (draw: (id: string, floors: number) => string) =>
  LANDSCAPE + FROM_THE_LAKE.map((id, i) => `<g transform="translate(${houseX(i)} ${ROW.ground})">${draw(id, getHouse(id)!.floors)}</g>`).join("") + TREES;

/** the six houses in a row; homes that are not in `lit` stay dark */
export const rowScene = (lit: Apartment[]) =>
  inRow(
    (id, floors) =>
      houseMarkup(id, floors) +
      lit
        .filter((a) => a.house === id)
        .map(litMarkup)
        .join(""),
  );

/** the same row, as far as each house is built */
export const buildingScene = () =>
  inRow((id, floors) => {
    const done = HOUSE_PROGRESS[id];
    const built = ((houseHeight(floors) + (done > 95 ? ROOF : 0)) * done) / 100;
    return `${houseOutline(floors, "#4a666c")}<clipPath id="built-so-far-${id}"><path d="M-3 0h${HOUSE_W + 18}v-${built}H-3z"/></clipPath><g clip-path="url(#built-so-far-${id})">${houseMarkup(id, floors)}</g>`;
  });

/** where the shore is, and how far the scene reaches up and down */
export const LAKE = { width: 1600, top: -140, shore: 436, bottom: 800 };

const pine = (x: number, i: number) => {
  const s = 15 + ((i * 7) % 11);
  return `M${x} ${LAKE.shore + 2 - s * 2.6}l${s * 0.62} ${s * 1.1}h-${s * 0.28}l${s * 0.42} ${s * 0.95}v${s * 0.55}h-${s * 1.52}v-${s * 0.55}l${s * 0.42}-${s * 0.95}h-${s * 0.28}z`;
};
const PINES = [40, 74, 98, 668, 700, 726, 870, 896, 918, 1278, 1304, 1338, 1520, 1548].map(pine).join("");
/** x, y and length of the lines on the water */
const WAVES = [
  [40, 470, 120],
  [262, 492, 70],
  [640, 462, 90],
  [720, 520, 150],
  [1150, 526, 130],
  [1390, 466, 100],
  [160, 548, 160],
  [700, 588, 90],
  [900, 566, 110],
  [1240, 576, 170],
  [60, 624, 100],
  [560, 640, 190],
  [1040, 630, 80],
  [1420, 622, 120],
  [240, 690, 140],
  [860, 700, 200],
  [1300, 690, 90],
  [520, 752, 110],
]
  .map(([x, y, w]) => `M${x} ${y}h${w}`)
  .join("");

/** Blue Lake with a sailing boat, and the two houses nearest to it on the other shore */
export const lakeScene = () => {
  const { width: W, shore, bottom } = LAKE;
  const houses = (
    [
      ["6", 946],
      ["5", 1100],
    ] as const
  ).map(([id, x]) => `<g transform="translate(${x} ${shore}) scale(.72)">${houseMarkup(id, getHouse(id)!.floors)}${byHouse(id).map(litMarkup).join("")}</g>`);
  return (
    `<path d="M0 330C190 270 330 250 520 300s330 44 540 6 380-20 540 14v120H0z" fill="#E6B9AC"/>` +
    `<path d="M0 392C200 350 420 372 640 384s500-34 960-6v64H0z" fill="#CF9C93"/>` +
    houses.join("") +
    `<path d="${PINES}" fill="#1D4440"/>` +
    `<path d="M0 ${shore}h${W}v${bottom - shore}H0z" fill="#8DB7B6"/><path d="M0 ${shore}h${W}v5H0z" fill="#6FA09F"/>` +
    // the lit windows on the water
    `<path d="M970 452h84M988 470h58M962 490h96M996 512h40M1122 454h92M1138 474h60M1116 496h84" stroke="#FCC97E" stroke-width="4" stroke-linecap="round" opacity=".75"/>` +
    `<path d="${WAVES}" stroke="#C6DEDC" stroke-width="3" stroke-linecap="round"/>` +
    `<g transform="translate(490 566)"><path d="M-74-6l16 26H60L82-6z" fill="#0C2A30"/><path d="M4-14v-190L88-14z" fill="#F7E9E2"/><path d="M-6-14v-156L-62-14z" fill="#EED7CC"/><path d="M-86 32h190M-40 46h110" stroke="#C6DEDC" stroke-width="3" stroke-linecap="round"/></g>`
  );
};

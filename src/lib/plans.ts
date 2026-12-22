/**
 * Floor plans as data, in centimetres. Every plan on the site – cards, apartment pages,
 * social images and /plans/*.svg – is drawn from these specs, so they always agree.
 *
 * How a plan is built: the outline is filled with the wall colour, rooms are cut out of it
 * (net inner sizes, so walls are simply the gaps between rooms), then openings and furniture go on top.
 */

type Rect = [x: number, y: number, w: number, h: number];

export type PlanRoom = {
  name: string;
  at: Rect;
  /** extra rectangles that belong to the same room (L-shapes, wide openings) */
  plus?: Rect[];
  kind?: "wet" | "out";
  /** centre of the label: a place in the room where it touches no furniture and no door */
  label: [number, number];
  /** how wide the drawing has to be, in pixels, for the name to fit as well (see PlanWithRooms) */
  nameFrom?: 520 | 580 | 660 | 740 | 820;
};

type Opening =
  /** `at` is the hole in the wall. `hinge`: a = left/top end, b = right/bottom end. `into`: + = right/down, - = left/up */
  { t: "door"; at: Rect; hinge: "a" | "b"; into: "+" | "-"; front?: true } | { t: "gap"; at: Rect } | { t: "window"; at: Rect };

type Item = [symbol: SymbolName, x: number, y: number, rotate?: 0 | 90 | 180 | 270, w?: number, h?: number];

export type PlanSpec = {
  key: string;
  w: number;
  h: number;
  outline: [number, number][];
  /** open balcony outside the walls */
  balcony?: Rect;
  rooms: PlanRoom[];
  openings: Opening[];
  items: Item[];
};

/* ------------------------------------------------------------------ */
/*  Furniture. Each symbol sits with its back to the wall at y = 0.     */
/* ------------------------------------------------------------------ */

const r = (x: number, y: number, w: number, h: number, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ""}/>`;
const c = (x: number, y: number, rad: number) => `<circle cx="${x}" cy="${y}" r="${rad}"/>`;
const p = (d: string) => `<path d="${d}"/>`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const SYMBOLS = {
  bed2: () => ({ w: 165, h: 208, d: r(0, 0, 165, 208, 4) + r(12, 12, 64, 38, 7) + r(89, 12, 64, 38, 7) + p("M0 66H165M0 66C40 78 120 78 165 66") }),
  bed1: () => ({ w: 95, h: 205, d: r(0, 0, 95, 205, 4) + r(14, 12, 67, 36, 7) + p("M0 62H95M0 62C28 72 66 72 95 62") }),
  night: () => ({ w: 42, h: 38, d: r(0, 0, 42, 38, 2) + c(21, 19, 10) }),
  sofa: (w = 200, h = 88) => ({
    w,
    h,
    d: r(0, 0, w, h, 8) + p(`M18 22H${w - 18}V${h}M18 22V${h}`) + range(Math.max(1, Math.round((w - 36) / 75)) - 1).map((i) => p(`M${18 + ((w - 36) / Math.round((w - 36) / 75)) * (i + 1)} 22V${h}`)).join(""),
  }),
  armchair: () => ({ w: 74, h: 72, d: r(0, 0, 74, 72, 12) + p("M14 72V20C14 16 18 14 22 14H52C56 14 60 16 60 20V72") }),
  coffee: (w = 90, h = 50) => ({ w, h, d: r(0, 0, w, h, 6) }),
  round: (w = 50) => ({ w, h: w, d: c(w / 2, w / 2, w / 2) + c(w / 2, w / 2, w / 2 - 9) }),
  dining: (w = 140, h = 80) => {
    const n = Math.max(1, Math.round(w / 70));
    const step = w / n;
    const chairs = range(n)
      .map((i) => step * i + step / 2 - 20)
      .map((x) => r(x, -34, 40, 38, 9) + r(x, h - 4, 40, 38, 9))
      .join("");
    return { w, h, d: chairs + r(0, 0, w, h, 5) };
  },
  bistro: () => ({ w: 70, h: 70, d: r(-34, 15, 38, 40, 9) + r(66, 15, 38, 40, 9) + c(35, 35, 35) }),
  /** worktop with sink, hob and fridge */
  kitchen: (w = 260, h = 60) => ({
    w,
    h,
    d:
      r(0, 0, w, h) +
      r(w - 60, 0, 60, h) +
      p(`M${w - 42} 30H${w - 18}M${w - 36} 20L${w - 24} 40M${w - 24} 20L${w - 36} 40`) +
      r(18, 12, 52, 36, 5) +
      c(44, 30, 3) +
      r(w - 60 - 78, 8, 58, 44, 3) +
      c(w - 124, 20, 7) +
      c(w - 96, 20, 7) +
      c(w - 124, 40, 7) +
      c(w - 96, 40, 7),
  }),
  wardrobe: (w = 160, h = 58) => ({
    w,
    h,
    d: r(0, 0, w, h) + p(`M6 ${h / 2}H${w - 6}`) + p(range(Math.floor((w - 16) / 13)).map((i) => `M${10 + i * 13} 9l${i % 3 === 1 ? 3 : 0} ${h - 18}`).join("")),
  }),
  wc: () => ({ w: 38, h: 64, d: r(0, 0, 38, 16, 3) + `<ellipse cx="19" cy="41" rx="17" ry="22"/>` }),
  basin: (w = 60, h = 44) => ({ w, h, d: r(0, 0, w, h, 4) + `<ellipse cx="${w / 2}" cy="${h / 2 + 3}" rx="${w / 2 - 10}" ry="${h / 2 - 9}"/>` + p(`M${w / 2} 4V14`) }),
  bath: (w = 170, h = 75) => ({ w, h, d: r(0, 0, w, h) + r(8, 8, w - 16, h - 16, 22) + c(w - 30, h / 2, 4) }),
  shower: (w = 90, h = 90) => ({ w, h, d: r(0, 0, w, h) + p(`M0 0L${w} ${h}M${w} 0L0 ${h}`) + c(w / 2, h / 2, 6) }),
  washer: () => ({ w: 60, h: 60, d: r(0, 0, 60, 60) + c(30, 33, 19) + p("M8 8H26") }),
  desk: (w = 120, h = 58) => ({ w, h, d: r(0, 0, w, h) + r(w / 2 - 21, h - 8, 42, 40, 10) + p(`M${w / 2 - 22} 12H${w / 2 + 22}`) }),
  tv: (w = 130) => ({ w, h: 34, d: r(0, 0, w, 34) + r(w * 0.14, 8, w * 0.72, 7) }),
  plant: (w = 46) => ({
    w,
    h: w,
    d: range(6)
      .map((i) => `<ellipse cx="${w / 2}" cy="${w / 4}" rx="${w / 7}" ry="${w / 4}" transform="rotate(${i * 60} ${w / 2} ${w / 2})"/>`)
      .join(""),
  }),
} satisfies Record<string, (w?: number, h?: number) => { w: number; h: number; d: string }>;
type SymbolName = keyof typeof SYMBOLS;

function item([name, x, y, rot = 0, w, h]: Item) {
  const make = SYMBOLS[name] as (w?: number, h?: number) => { w: number; h: number; d: string };
  const s = make(w, h);
  // x, y is always the top-left corner of the rotated box, which keeps the specs readable
  const shift = { 0: [0, 0], 90: [s.h, 0], 180: [s.w, s.h], 270: [0, s.w] }[rot];
  return `<g transform="translate(${x + shift[0]} ${y + shift[1]})${rot ? ` rotate(${rot})` : ""}">${s.d}</g>`;
}

/* ------------------------------------------------------------------ */
/*  The nine layouts                                                    */
/* ------------------------------------------------------------------ */

const box = (w: number, h: number): [number, number][] => [
  [0, 0],
  [w, 0],
  [w, h],
  [0, h],
];

export const PLANS: Record<string, PlanSpec> = {
  "studio-a": {
    key: "studio-a",
    w: 400,
    h: 826,
    outline: box(400, 826),
    rooms: [
      { name: "Bathroom", at: [30, 30, 165, 215], kind: "wet", label: [112, 150] },
      { name: "Living and kitchen", at: [30, 257, 340, 400], plus: [[207, 30, 163, 230]], label: [156, 561] },
      { name: "Loggia", at: [30, 687, 340, 124], kind: "out", label: [244, 747] },
    ],
    openings: [
      { t: "door", at: [226, 0, 90, 30], hinge: "a", into: "+", front: true },
      { t: "door", at: [195, 160, 12, 75], hinge: "b", into: "+" },
      { t: "window", at: [60, 657, 190, 30] },
      { t: "door", at: [276, 657, 78, 30], hinge: "b", into: "-" },
      { t: "window", at: [30, 811, 340, 15] },
    ],
    items: [
      ["shower", 30, 30],
      ["basin", 131, 30],
      ["washer", 30, 185],
      ["wc", 131, 181, 180],
      ["wardrobe", 312, 30, 90, 150],
      ["kitchen", 30, 257, 270, 250],
      ["bistro", 140, 305],
      ["sofa", 282, 372, 90, 200],
      ["coffee", 190, 440, 90, 80, 46],
      ["armchair", 44, 716, 270],
      ["round", 134, 730, 0, 44],
      ["plant", 312, 756],
    ],
  },
  "studio-b": {
    key: "studio-b",
    w: 420,
    h: 812,
    outline: box(420, 812),
    rooms: [
      { name: "Shower room", at: [225, 30, 165, 215], kind: "wet", label: [307, 150] },
      { name: "Living and kitchen", at: [30, 257, 360, 525], plus: [[30, 30, 183, 230]], label: [208, 557] },
    ],
    openings: [
      { t: "door", at: [92, 0, 90, 30], hinge: "b", into: "+", front: true },
      { t: "door", at: [213, 160, 12, 75], hinge: "b", into: "-" },
      { t: "window", at: [60, 782, 140, 30] },
      { t: "window", at: [220, 782, 140, 30] },
    ],
    items: [
      ["shower", 300, 30],
      ["basin", 229, 30],
      ["washer", 330, 185],
      ["wc", 238, 181, 180],
      ["wardrobe", 30, 30, 270, 160],
      ["kitchen", 330, 257, 90, 250],
      ["bistro", 200, 300],
      ["sofa", 30, 330, 270, 190],
      ["coffee", 142, 385, 90, 84, 46],
      ["bed2", 182, 594, 90],
      ["night", 352, 548, 90],
      ["desk", 60, 700, 180, 110],
    ],
  },
  "studio-wide": {
    key: "studio-wide",
    w: 902,
    h: 440,
    outline: box(902, 440),
    rooms: [
      { name: "Bathroom", at: [30, 222, 210, 188], kind: "wet", label: [164, 282] },
      { name: "Living and kitchen", at: [252, 30, 460, 380], plus: [[30, 30, 226, 180]], label: [482, 194] },
      { name: "Loggia", at: [742, 30, 145, 380], kind: "out", label: [836, 274], nameFrom: 520 },
    ],
    openings: [
      { t: "door", at: [0, 66, 30, 90], hinge: "a", into: "+", front: true },
      { t: "door", at: [150, 210, 75, 12], hinge: "b", into: "-" },
      { t: "window", at: [712, 60, 30, 200] },
      { t: "door", at: [712, 296, 30, 80], hinge: "b", into: "+" },
      { t: "window", at: [887, 30, 15, 380] },
    ],
    items: [
      ["wardrobe", 132, 30, 0, 170],
      ["shower", 30, 320],
      ["washer", 30, 222],
      ["wc", 138, 346, 180],
      ["basin", 192, 340, 90, 60],
      ["kitchen", 310, 30, 0, 270],
      ["dining", 330, 300, 0, 140, 74],
      ["sofa", 500, 322, 180, 200],
      ["coffee", 555, 246, 0, 90, 46],
      ["tv", 604, 30, 0, 100],
      ["armchair", 776, 100, 90],
      ["round", 790, 188, 0, 50],
      ["plant", 836, 44],
    ],
  },
  "2room-a": {
    key: "2room-a",
    w: 860,
    h: 802,
    outline: box(860, 802),
    rooms: [
      { name: "Living and kitchen", at: [30, 30, 600, 380], label: [416, 182] },
      { name: "Loggia", at: [660, 30, 185, 380], kind: "out", label: [778, 266] },
      { name: "Hall", at: [30, 422, 378, 168], plus: [[262, 586, 146, 186]], label: [284, 474] },
      { name: "Bathroom", at: [30, 602, 220, 170], kind: "wet", label: [176, 666] },
      { name: "Bedroom", at: [420, 422, 410, 350], label: [530, 554] },
    ],
    openings: [
      { t: "door", at: [0, 456, 30, 90], hinge: "a", into: "+", front: true },
      { t: "gap", at: [150, 410, 150, 12] },
      { t: "door", at: [408, 446, 12, 80], hinge: "a", into: "+" },
      { t: "door", at: [160, 590, 75, 12], hinge: "b", into: "-" },
      { t: "window", at: [630, 60, 30, 200] },
      { t: "door", at: [630, 300, 30, 80], hinge: "b", into: "+" },
      { t: "window", at: [845, 30, 15, 380] },
      { t: "window", at: [830, 500, 30, 200] },
    ],
    items: [
      ["kitchen", 30, 30, 0, 330],
      ["dining", 76, 205, 0, 150, 84],
      ["sofa", 380, 322, 180, 220],
      ["coffee", 440, 238, 0, 100, 50],
      ["tv", 420, 30, 0, 150],
      ["armchair", 690, 60, 90],
      ["round", 700, 158, 0, 54],
      ["plant", 782, 44],
      ["wardrobe", 262, 714, 180, 146],
      ["bath", 30, 602, 270, 170, 75],
      ["basin", 116, 728, 180, 60],
      ["wc", 196, 708, 180],
      ["bed2", 600, 564, 180],
      ["night", 552, 734, 180],
      ["night", 772, 734, 180],
      ["wardrobe", 420, 594, 270, 178],
      ["desk", 610, 422, 0, 130],
    ],
  },
  "2room-b": {
    key: "2room-b",
    w: 964,
    h: 648,
    outline: box(964, 648),
    balcony: [330, -112, 250, 112],
    rooms: [
      { name: "Kitchen", at: [30, 30, 250, 380], label: [176, 94] },
      { name: "Living room", at: [292, 30, 330, 420], label: [430, 154] },
      { name: "Bedroom", at: [634, 30, 300, 420], label: [784, 318] },
      { name: "Bathroom", at: [30, 422, 220, 196], kind: "wet", label: [140, 526], nameFrom: 580 },
      { name: "Hall", at: [262, 462, 672, 156], label: [596, 510] },
    ],
    openings: [
      { t: "door", at: [934, 500, 30, 90], hinge: "a", into: "-", front: true },
      { t: "door", at: [280, 326, 12, 75], hinge: "b", into: "-" },
      { t: "door", at: [330, 450, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [660, 450, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [250, 500, 12, 75], hinge: "a", into: "+" },
      { t: "window", at: [70, 0, 160, 30] },
      { t: "window", at: [340, 0, 130, 30] },
      { t: "door", at: [490, 0, 78, 30], hinge: "b", into: "+" },
      { t: "window", at: [700, 0, 170, 30] },
    ],
    items: [
      ["kitchen", 30, 30, 270, 260],
      ["dining", 158, 150, 90, 120, 76],
      ["sofa", 534, 120, 90, 210],
      ["coffee", 440, 200, 90, 96, 50],
      ["tv", 292, 150, 270, 140],
      ["bath", 30, 422, 0, 170, 75],
      ["basin", 30, 540, 270, 60],
      ["wc", 100, 554, 180],
      ["washer", 180, 558],
      ["bed2", 726, 100, 90],
      ["night", 896, 56, 90],
      ["night", 896, 270, 90],
      ["wardrobe", 760, 392, 180, 174],
      ["wardrobe", 420, 560, 180, 300],
      ["armchair", 350, -92, 90],
      ["round", 444, -80, 0, 44],
    ],
  },
  "3room-a": {
    key: "3room-a",
    w: 1052,
    h: 854,
    outline: box(1052, 854),
    balcony: [120, -130, 380, 130],
    rooms: [
      { name: "Living and kitchen", at: [30, 30, 600, 450], label: [444, 254] },
      { name: "Bedroom 1", at: [642, 30, 380, 450], label: [832, 354] },
      { name: "Hall", at: [30, 492, 520, 140], label: [236, 556] },
      { name: "Toilet", at: [30, 644, 110, 180], kind: "wet", label: [104, 736], nameFrom: 740 },
      { name: "Bathroom", at: [152, 644, 260, 180], kind: "wet", label: [302, 696] },
      { name: "Store", at: [424, 644, 126, 180], label: [486, 712] },
      { name: "Bedroom 2", at: [562, 492, 460, 332], label: [820, 656] },
    ],
    openings: [
      { t: "door", at: [0, 516, 30, 90], hinge: "a", into: "+", front: true },
      { t: "gap", at: [180, 480, 170, 12] },
      { t: "door", at: [630, 390, 12, 80], hinge: "b", into: "+" },
      { t: "door", at: [550, 530, 12, 80], hinge: "a", into: "+" },
      { t: "door", at: [48, 632, 72, 12], hinge: "a", into: "+" },
      { t: "door", at: [320, 632, 75, 12], hinge: "b", into: "-" },
      { t: "door", at: [450, 632, 72, 12], hinge: "b", into: "-" },
      { t: "window", at: [130, 0, 200, 30] },
      { t: "door", at: [370, 0, 84, 30], hinge: "b", into: "+" },
      { t: "window", at: [740, 0, 190, 30] },
      { t: "window", at: [1022, 560, 30, 200] },
    ],
    items: [
      ["kitchen", 30, 60, 270, 340],
      ["dining", 140, 190, 90, 160, 86],
      ["sofa", 390, 392, 180, 230],
      ["coffee", 455, 306, 0, 100, 50],
      ["tv", 460, 30, 0, 150],
      ["plant", 330, 424, 0, 50],
      ["bed2", 814, 130, 90],
      ["night", 984, 84, 90],
      ["night", 984, 302, 90],
      ["wardrobe", 642, 30, 270, 220],
      ["wc", 66, 760, 180],
      ["basin", 152, 644, 270, 70],
      ["bath", 152, 749, 0, 170, 75],
      ["washer", 352, 764],
      ["wardrobe", 424, 766, 180, 126],
      ["bed1", 594, 619, 180],
      ["night", 692, 786, 180],
      ["desk", 850, 766, 180, 130],
      ["wardrobe", 720, 492, 0, 180],
      ["armchair", 150, -108, 90],
      ["round", 244, -92, 0, 50],
      ["armchair", 316, -108, 270],
      ["plant", 434, -112],
    ],
  },
  "3room-b": {
    key: "3room-b",
    w: 1054,
    h: 834,
    outline: box(1054, 834),
    balcony: [410, -120, 300, 120],
    rooms: [
      { name: "Bedroom 1", at: [30, 30, 330, 450], label: [192, 350] },
      { name: "Living room", at: [372, 30, 380, 450], label: [550, 418] },
      { name: "Kitchen", at: [764, 30, 260, 450], label: [870, 310] },
      { name: "Bedroom 2", at: [30, 492, 462, 312], label: [288, 648] },
      { name: "Hall", at: [504, 492, 520, 140], label: [818, 552] },
      { name: "Store", at: [504, 644, 126, 160], label: [566, 696] },
      { name: "Bathroom", at: [642, 644, 260, 160], kind: "wet", label: [764, 688], nameFrom: 520 },
      { name: "Toilet", at: [914, 644, 110, 160], kind: "wet", label: [976, 668], nameFrom: 820 },
    ],
    openings: [
      { t: "door", at: [1024, 516, 30, 90], hinge: "a", into: "-", front: true },
      { t: "door", at: [360, 390, 12, 80], hinge: "b", into: "-" },
      { t: "gap", at: [560, 480, 150, 12] },
      { t: "door", at: [780, 480, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [492, 536, 12, 80], hinge: "a", into: "-" },
      { t: "door", at: [530, 632, 72, 12], hinge: "a", into: "-" },
      { t: "door", at: [660, 632, 75, 12], hinge: "a", into: "-" },
      { t: "door", at: [934, 632, 72, 12], hinge: "b", into: "+" },
      { t: "window", at: [110, 0, 180, 30] },
      { t: "window", at: [430, 0, 150, 30] },
      { t: "door", at: [606, 0, 84, 30], hinge: "b", into: "+" },
      { t: "window", at: [810, 0, 160, 30] },
      { t: "window", at: [0, 560, 30, 180] },
    ],
    items: [
      ["bed2", 30, 130, 270],
      ["night", 30, 84, 270],
      ["night", 30, 300, 270],
      ["wardrobe", 302, 60, 90, 230],
      ["sofa", 372, 130, 270, 230],
      ["coffee", 492, 195, 90, 100, 50],
      ["tv", 718, 160, 90, 150],
      ["plant", 690, 420, 0, 50],
      ["kitchen", 964, 30, 90, 330],
      ["dining", 802, 110, 90, 140, 80],
      ["bed1", 60, 599, 180],
      ["night", 160, 766, 180],
      ["desk", 60, 492, 0, 130],
      ["wardrobe", 330, 746, 180, 162],
      ["wardrobe", 504, 746, 180, 126],
      ["bath", 732, 729, 0, 170, 75],
      ["basin", 642, 720, 270, 70],
      ["washer", 842, 644, 90],
      ["wc", 950, 740, 180],
      ["armchair", 436, -100, 90],
      ["round", 530, -86, 0, 46],
      ["armchair", 600, -100, 270],
    ],
  },
  "4room-a": {
    key: "4room-a",
    w: 1354,
    h: 1030,
    outline: [
      [0, 0],
      [1354, 0],
      [1354, 892],
      [530, 892],
      [530, 1030],
      [0, 1030],
    ],
    rooms: [
      { name: "Loggia", at: [30, 15, 470, 150], kind: "out", label: [308, 91] },
      { name: "Living and kitchen", at: [30, 195, 470, 625], label: [308, 507] },
      { name: "Hall", at: [30, 832, 470, 168], label: [264, 888] },
      { name: "Bedroom 2", at: [512, 30, 350, 420], label: [686, 302] },
      { name: "Main bedroom", at: [874, 30, 450, 420], label: [1116, 326] },
      { name: "Corridor", at: [512, 462, 500, 140], label: [910, 522] },
      { name: "Shower room", at: [512, 614, 200, 248], kind: "wet", label: [634, 726], nameFrom: 820 },
      { name: "Bathroom", at: [724, 614, 288, 248], kind: "wet", label: [878, 742], nameFrom: 520 },
      { name: "Bedroom 3", at: [1024, 462, 300, 400], label: [1202, 718] },
    ],
    openings: [
      { t: "door", at: [330, 1000, 90, 30], hinge: "b", into: "-", front: true },
      { t: "gap", at: [180, 820, 180, 12] },
      { t: "gap", at: [500, 476, 12, 112] },
      { t: "door", at: [760, 450, 80, 12], hinge: "b", into: "-" },
      { t: "door", at: [900, 450, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [1012, 500, 12, 80], hinge: "a", into: "+" },
      { t: "door", at: [612, 602, 75, 12], hinge: "b", into: "-" },
      { t: "door", at: [740, 602, 75, 12], hinge: "a", into: "-" },
      { t: "window", at: [30, 0, 470, 15] },
      { t: "window", at: [70, 165, 230, 30] },
      { t: "door", at: [350, 165, 84, 30], hinge: "b", into: "+" },
      { t: "window", at: [590, 0, 190, 30] },
      { t: "window", at: [980, 0, 230, 30] },
      { t: "window", at: [1324, 110, 30, 180] },
      { t: "window", at: [1324, 560, 30, 190] },
    ],
    items: [
      ["armchair", 70, 52, 90],
      ["round", 160, 66, 0, 50],
      ["plant", 440, 96, 0, 50],
      ["sofa", 30, 240, 270, 240],
      ["coffee", 150, 310, 90, 106, 54],
      ["tv", 466, 300, 90, 150],
      ["dining", 220, 610, 0, 190, 90],
      ["kitchen", 30, 500, 270, 310],
      ["wardrobe", 30, 942, 180, 270],
      ["bed1", 540, 30],
      ["night", 640, 30],
      ["desk", 804, 60, 90, 130],
      ["wardrobe", 512, 392, 180, 210],
      ["bed2", 1118, 102, 90],
      ["night", 1286, 58, 90],
      ["night", 1286, 272, 90],
      ["wardrobe", 1000, 392, 180, 324],
      ["shower", 512, 772],
      ["basin", 512, 660, 270, 70],
      ["wc", 650, 798, 180],
      ["bath", 724, 787, 0, 170, 75],
      ["basin", 916, 818, 180, 80],
      ["wc", 948, 660, 90],
      ["washer", 724, 700, 270],
      ["bed1", 1229, 462],
      ["night", 1180, 462],
      ["desk", 1130, 804, 180, 130],
      ["wardrobe", 1024, 690, 270, 172],
    ],
  },
  "4room-b": {
    key: "4room-b",
    w: 1264,
    h: 1032,
    outline: box(1264, 1032),
    balcony: [90, -130, 400, 130],
    rooms: [
      { name: "Living room", at: [30, 30, 520, 440], label: [360, 250] },
      { name: "Kitchen", at: [562, 30, 300, 440], label: [752, 338] },
      { name: "Bedroom 2", at: [874, 30, 360, 440], label: [1052, 310] },
      { name: "Hall", at: [30, 482, 1204, 128], label: [632, 546] },
      { name: "Main bedroom", at: [30, 622, 460, 380], label: [180, 742] },
      { name: "Shower room", at: [502, 622, 180, 220], kind: "wet", label: [592, 738], nameFrom: 660 },
      { name: "Bathroom", at: [694, 622, 228, 220], kind: "wet", label: [844, 694], nameFrom: 660 },
      { name: "Dressing room", at: [502, 854, 420, 148], label: [712, 898], nameFrom: 520 },
      { name: "Bedroom 3", at: [934, 622, 300, 380], label: [1112, 746] },
    ],
    openings: [
      { t: "door", at: [0, 502, 30, 90], hinge: "a", into: "+", front: true },
      { t: "door", at: [430, 470, 84, 12], hinge: "b", into: "-" },
      { t: "door", at: [600, 470, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [900, 470, 80, 12], hinge: "a", into: "-" },
      { t: "door", at: [330, 610, 80, 12], hinge: "a", into: "+" },
      { t: "door", at: [830, 610, 75, 12], hinge: "b", into: "-" },
      { t: "door", at: [960, 610, 80, 12], hinge: "a", into: "+" },
      { t: "door", at: [490, 760, 12, 72], hinge: "b", into: "-" },
      { t: "door", at: [490, 890, 12, 78], hinge: "b", into: "-" },
      { t: "window", at: [100, 0, 220, 30] },
      { t: "door", at: [360, 0, 84, 30], hinge: "b", into: "+" },
      { t: "window", at: [620, 0, 170, 30] },
      { t: "window", at: [960, 0, 190, 30] },
      { t: "window", at: [1234, 120, 30, 180] },
      { t: "window", at: [1234, 720, 30, 180] },
      { t: "window", at: [336, 1002, 140, 30] },
    ],
    items: [
      ["sofa", 30, 120, 270, 240],
      ["coffee", 150, 190, 90, 106, 54],
      ["armchair", 210, 390, 180],
      ["tv", 516, 150, 90, 170],
      ["plant", 480, 50, 0, 50],
      ["kitchen", 562, 30, 270, 330],
      ["dining", 732, 110, 90, 160, 86],
      ["bed1", 1139, 30],
      ["night", 1088, 30],
      ["desk", 874, 90, 270, 130],
      ["wardrobe", 1024, 412, 180, 210],
      ["wardrobe", 1176, 482, 90, 128],
      ["bed2", 110, 794, 180],
      ["night", 62, 964, 180],
      ["night", 282, 964, 180],
      ["shower", 502, 622, 0, 180, 80],
      ["wc", 520, 778, 180],
      ["basin", 600, 798, 180, 70],
      ["bath", 694, 672, 270, 170, 75],
      ["wc", 858, 740, 90],
      ["basin", 780, 798, 180, 70],
      ["wardrobe", 580, 944, 180, 342],
      ["bed1", 1139, 797, 180],
      ["night", 1090, 964, 180],
      ["wardrobe", 934, 944, 180, 140],
      ["armchair", 124, -108, 90],
      ["round", 218, -92, 0, 50],
      ["armchair", 290, -108, 270],
      ["plant", 424, -112],
    ],
  },
};

/* ------------------------------------------------------------------ */
/*  Measuring                                                           */
/* ------------------------------------------------------------------ */

const m2 = ([, , w, h]: Rect) => (w * h) / 10_000;
const roomArea = (room: PlanRoom) => m2(room.at) + (room.plus ?? []).reduce((n, x) => n + m2(x), 0);
export const planArea = (spec: PlanSpec) => spec.rooms.reduce((n, room) => n + roomArea(room), 0);

/**
 * Rooms with their share of a real home’s area, largest first (or in drawing order with sort = false).
 * Rounded to 0.1 m² so that they add up to exactly the total.
 */
export function roomAreas(spec: PlanSpec, total: number, sort = true) {
  const k = total / planArea(spec);
  const rows = spec.rooms.map((room) => ({ name: room.name, area: Math.round(roomArea(room) * k * 10) / 10 }));
  const largest = rows.reduce((x, y) => (y.area > x.area ? y : x));
  const rest = total - rows.reduce((n, x) => n + x.area, 0);
  largest.area = Math.round((largest.area + rest) * 10) / 10;
  return sort ? rows.sort((x, y) => y.area - x.area) : rows;
}

/** bathrooms, shower rooms and separate toilets in a plan */
export const bathroomsOf = (spec: PlanSpec) => ({
  full: spec.rooms.filter((x) => /bathroom|shower room/i.test(x.name)).length,
  toilets: spec.rooms.filter((x) => x.name === "Toilet").length,
});

/** the drawing’s frame in cm, including the balcony and a margin for the walls’ stroke */
export function planFrame(spec: PlanSpec) {
  const top = spec.balcony ? Math.min(0, spec.balcony[1]) : 0;
  return { x: -4, y: top - 4, w: spec.w + 8, h: spec.h - top + 8 };
}

/* ------------------------------------------------------------------ */
/*  Drawing                                                             */
/* ------------------------------------------------------------------ */

const INK = "#12363D";
const LINE = "#5F7B80";
const LAMP = "#FCC97E";

function opening(o: Opening) {
  const [x, y, w, h] = o.at;
  const vertical = h > w; // hole in a vertical wall
  // reaches a little into the rooms, so no hairline of wall colour shows at the joints
  const hole = vertical ? `<rect x="${x - 2}" y="${y}" width="${w + 4}" height="${h}" fill="#fff"/>` : `<rect x="${x}" y="${y - 2}" width="${w}" height="${h + 4}" fill="#fff"/>`;
  if (o.t === "gap") return hole;
  if (o.t === "window") {
    const bar = vertical
      ? `<rect x="${x + w / 2 - 4}" y="${y}" width="8" height="${h}" fill="${LAMP}"/>`
      : `<rect x="${x}" y="${y + h / 2 - 4}" width="${w}" height="8" fill="${LAMP}"/>`;
    return `${hole}${bar}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}"/>`;
  }
  const len = vertical ? h : w;
  const s = o.into === "+" ? 1 : -1;
  // the front door sits in a 30 cm outer wall and gets a small arrow
  const front = o.front
    ? vertical
      ? `<path d="M${x + 15 - s * 9} ${y + h / 2 - 13}l${s * 20} 13l${-s * 20} 13z" fill="${INK}"/>`
      : `<path d="M${x + w / 2 - 13} ${y + 15 - s * 9}l13 ${s * 20}l13 ${-s * 20}z" fill="${INK}"/>`
    : "";
  let hx: number, hy: number, ox: number, oy: number, cx: number, cy: number;
  if (vertical) {
    hx = s > 0 ? x + w : x;
    hy = o.hinge === "a" ? y : y + h;
    [ox, oy] = [hx + s * len, hy];
    [cx, cy] = [hx, o.hinge === "a" ? y + h : y];
  } else {
    hy = s > 0 ? y + h : y;
    hx = o.hinge === "a" ? x : x + w;
    [ox, oy] = [hx, hy + s * len];
    [cx, cy] = [o.hinge === "a" ? x + w : x, hy];
  }
  const cross = (ox - hx) * (cy - hy) - (oy - hy) * (cx - hx);
  return `${hole}${front}<path d="M${hx} ${hy}L${ox} ${oy}" stroke="${INK}" stroke-width="1.6"/><path d="M${ox} ${oy}A${len} ${len} 0 0 ${cross > 0 ? 1 : 0} ${cx} ${cy}" stroke="${LINE}"/>`;
}

/** Inner markup of the drawing (no <svg> wrapper). `line` is the stroke width in screen pixels. */
export function planMarkup(spec: PlanSpec, { line = 1 }: { line?: number } = {}) {
  const id = `d-${spec.key}`;
  const rect = ([x, y, w, h]: Rect, fill: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const floor = (room: PlanRoom) => (room.kind === "out" ? `url(#${id})` : room.kind === "wet" ? "#F3F8F7" : "#fff");
  const balcony = spec.balcony
    ? `${rect(spec.balcony, `url(#${id})`)}<path d="M${spec.balcony[0]} 0V${spec.balcony[1]}H${spec.balcony[0] + spec.balcony[2]}V0" stroke="${INK}" stroke-width="2.4"/>`
    : "";
  return (
    `<defs><pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#fff"/><path d="M0 0H24" stroke="#C3D3D2" stroke-width="2"/></pattern></defs>` +
    `<g fill="none" stroke-width="${line}" vector-effect="non-scaling-stroke">` +
    balcony +
    `<path d="M${spec.outline.map((pt) => pt.join(" ")).join("L")}Z" fill="${INK}"/>` +
    spec.rooms.map((room) => rect(room.at, floor(room)) + (room.plus ?? []).map((x) => rect(x, floor(room))).join("")).join("") +
    spec.openings.map(opening).join("") +
    `<g fill="#fff" stroke="${LINE}">${spec.items.map(item).join("")}</g>` +
    `</g>`
  ).replace(/<(path|rect|circle|ellipse) /g, '<$1 vector-effect="non-scaling-stroke" ');
}

/** A complete, standalone SVG file. */
export function planSvg(spec: PlanSpec, opts?: { line?: number; width?: number }) {
  const f = planFrame(spec);
  const width = opts?.width ?? f.w;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f.x} ${f.y} ${f.w} ${f.h}" width="${width}" height="${Math.round((width * f.h) / f.w)}">${planMarkup(spec, opts)}</svg>`;
}

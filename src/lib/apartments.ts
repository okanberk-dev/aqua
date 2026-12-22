import { monthlyPayment } from "./format";
import { site } from "./site";

export type Layout = {
  key: string;
  /** 0 = studio; otherwise bedrooms + the living room */
  rooms: number;
  baseArea: number;
  /** size of the drawing in cm, balcony included; checked against lib/plans.ts when the plans are built */
  w: number;
  h: number;
  /** the kitchen is part of the living room */
  openPlan: boolean;
  outdoor?: "Loggia" | "Balcony";
  sides: "standard" | "corner" | "three-sided";
};

/** The nine floor plans. The drawings themselves live in lib/plans.ts. */
export const LAYOUTS: Layout[] = [
  { key: "studio-a", rooms: 0, baseArea: 25, w: 408, h: 834, openPlan: true, outdoor: "Loggia", sides: "standard" },
  { key: "studio-b", rooms: 0, baseArea: 26.5, w: 428, h: 820, openPlan: true, sides: "standard" },
  { key: "studio-wide", rooms: 0, baseArea: 31, w: 910, h: 448, openPlan: true, outdoor: "Loggia", sides: "standard" },
  { key: "2room-a", rooms: 2, baseArea: 55, w: 868, h: 810, openPlan: true, outdoor: "Loggia", sides: "standard" },
  { key: "2room-b", rooms: 2, baseArea: 52, w: 972, h: 768, openPlan: false, outdoor: "Balcony", sides: "standard" },
  { key: "3room-a", rooms: 3, baseArea: 75, w: 1060, h: 992, openPlan: true, outdoor: "Balcony", sides: "corner" },
  { key: "3room-b", rooms: 3, baseArea: 72, w: 1062, h: 962, openPlan: false, outdoor: "Balcony", sides: "corner" },
  { key: "4room-a", rooms: 4, baseArea: 115, w: 1362, h: 1038, openPlan: true, outdoor: "Loggia", sides: "corner" },
  { key: "4room-b", rooms: 4, baseArea: 108, w: 1272, h: 1170, openPlan: false, outdoor: "Balcony", sides: "three-sided" },
];

/** one plan of each size, for places that show the sizes side by side */
export const ONE_OF_EACH = ["studio-a", "2room-a", "3room-a", "4room-a"].map((key) => LAYOUTS.find((l) => l.key === key)!);

export type House = {
  id: string;
  floors: number;
  keys: string;
  /** pin position on the general plan image, in % */
  pin: { x: number; y: number };
};

export const HOUSES: House[] = [
  { id: "1", floors: 12, keys: "Q4 2026", pin: { x: 80.5, y: 36 } },
  { id: "2", floors: 12, keys: "Q4 2026", pin: { x: 80, y: 62 } },
  { id: "3", floors: 10, keys: "Q2 2027", pin: { x: 62.5, y: 45 } },
  { id: "4", floors: 10, keys: "Q2 2027", pin: { x: 53.5, y: 31 } },
  { id: "5", floors: 9, keys: "Q4 2027", pin: { x: 39.5, y: 26 } },
  { id: "6", floors: 14, keys: "Q4 2027", pin: { x: 22, y: 12 } },
];

export const KEYS_OPTIONS = ["Q4 2026", "Q2 2027", "Q4 2027"] as const;

/** things people filter by; the order is the order of the filter chips */
export const FEATURES = [
  "Loggia",
  "Balcony",
  "Terrace",
  "Courtyard view",
  "3 m ceilings",
  "Ready to move in",
  "Designer finish",
  "Shell finish",
  "Corner layout",
  "Three-sided layout",
  "Parking space available",
] as const;
export type Feature = (typeof FEATURES)[number];

export type Finish = "designer" | "ready" | "shell";
export const FINISH: Record<Finish, { name: Feature; text: string }> = {
  designer: { name: "Designer finish", text: "Finished by our interior architects, with fitted furniture in the kitchen and hallway." },
  ready: { name: "Ready to move in", text: "Painted walls, laid floors, tiled bathroom and interior doors. Bring your furniture." },
  shell: { name: "Shell finish", text: "Level walls and floors, wiring and plumbing in place, ready for your own design." },
};

export type Apartment = {
  /** number of the home, also used in the URL */
  id: number;
  house: string;
  floor: number;
  floors: number;
  rooms: number;
  openPlan: boolean;
  area: number;
  price: number;
  oldPrice?: number;
  keys: string;
  ceiling: number;
  finish: Finish;
  sides: Layout["sides"];
  features: Feature[];
  layout: Layout;
  suitableFor: string[];
};

/* deterministic PRNG so server & client render the same catalogue */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Demo data. The order and number of rnd() calls decide every id, area and price,
 * so do not add, remove or reorder them.
 */
function build(): Apartment[] {
  const rnd = mulberry32(2026);
  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rnd() * arr.length)];
  const weighted: Layout[] = LAYOUTS.flatMap((l) => Array(l.rooms === 0 ? 3 : l.rooms === 4 ? 2 : 3).fill(l));
  const list: Apartment[] = [];
  const counters: Record<string, number> = {};

  for (let i = 0; i < 132; i++) {
    const house = HOUSES[i % HOUSES.length];
    const layout = pick(weighted);
    const floor = 2 + Math.floor(rnd() * (house.floors - 1));
    const area = Math.round((layout.baseArea + (rnd() * 4 - 1.5)) * 10) / 10;
    const ppm = 3050 + floor * 22 + Math.floor(rnd() * 420) + (layout.rooms === 0 ? 380 : 0);
    const price = Math.round((area * ppm) / 100) * 100;
    const ceiling = rnd() > 0.55 ? 3.05 : 2.85;
    const finish = pick(["designer", "ready", "shell"] as const);
    if (layout.rooms >= 3 && rnd() > 0.5) rnd(); // was: random plan type, now it comes from the drawing

    const has = new Set<Feature>();
    if (ceiling >= 3) has.add("3 m ceilings");
    if (floor >= house.floors - 1) has.add("Terrace");
    else rnd();
    rnd(); // was: random loggia, now it comes from the drawing
    if (layout.outdoor) has.add(layout.outdoor);
    has.add(FINISH[finish].name);
    if (rnd() > 0.45) has.add("Parking space available");
    if (rnd() > 0.6) has.add("Courtyard view");
    rnd(); // was: random concierge, which every house has
    if (layout.sides === "corner") has.add("Corner layout");
    if (layout.sides === "three-sided") has.add("Three-sided layout");

    counters[house.id] = (counters[house.id] ?? 0) + 1;
    const id = Number(house.id) * 1000 + floor * 10 + (counters[house.id] % 10);
    if (list.some((a) => a.id === id)) continue;

    const suitableFor =
      layout.rooms === 0
        ? ["One person", "A couple"]
        : layout.rooms === 2
          ? ["A couple", "A family with one child"]
          : layout.rooms === 3
            ? ["A family with one or two children"]
            : ["A large family", "Working from home"];

    if (layout.rooms >= 2) rnd(); // was: random kitchen type, now it comes from the drawing

    list.push({
      id,
      house: house.id,
      floor,
      floors: house.floors,
      rooms: layout.rooms,
      openPlan: layout.openPlan,
      area,
      price,
      oldPrice: rnd() > 0.86 ? Math.round((price * 1.07) / 100) * 100 : undefined,
      keys: house.keys,
      ceiling,
      finish,
      sides: layout.sides,
      features: FEATURES.filter((x) => has.has(x)),
      layout,
      suitableFor,
    });
  }
  return list;
}

export const APARTMENTS: Apartment[] = build();

export const getApartment = (id: number) => APARTMENTS.find((a) => a.id === id);

/** window column of the home on the drawn facade (0–9); replace with the real position once it is known */
export const bayOf = (a: Pick<Apartment, "id">) => a.id % 10;

/** "Home 1051" */
export const nameOf = (a: Pick<Apartment, "id">) => `Home ${a.id}`;
/** "1-bedroom flat" */
export const typeOf = (a: Pick<Apartment, "rooms">) => roomTypeOf(a.rooms).name;
/** "1-bedroom flat, 54.3 m²" */
export const titleOf = (a: Pick<Apartment, "rooms" | "area">) => `${typeOf(a)}, ${a.area} m²`;
export const pricePerM2 = (a: Pick<Apartment, "price" | "area">) => Math.round(a.price / a.area);
/** Months from the last update of the site to the end of the quarter in which the keys are due: how long an instalment plan can run. */
export const monthsToKeys = (keys: string) => {
  const [quarter, year] = keys.slice(1).split(" ").map(Number);
  const [thisYear, thisMonth] = site.updatedAt.split("-").map(Number);
  return Math.max(0, (year - thisYear) * 12 + quarter * 3 - thisMonth);
};
export const mortgageFrom = (price: number) => monthlyPayment(price * 0.85, 3, 30);

export const minPrice = Math.min(...APARTMENTS.map((a) => a.price));
export const maxPrice = Math.max(...APARTMENTS.map((a) => a.price));
export const minArea = Math.floor(Math.min(...APARTMENTS.map((a) => a.area)));
export const maxArea = Math.ceil(Math.max(...APARTMENTS.map((a) => a.area)));
export const maxFloor = Math.max(...HOUSES.map((h) => h.floors));

export function similarTo(a: Apartment, n = 4) {
  return APARTMENTS.filter((x) => x.id !== a.id && x.rooms === a.rooms)
    .sort((x, y) => Math.abs(x.price - a.price) - Math.abs(y.price - a.price))
    .slice(0, n);
}

export function houseStats(houseId: string) {
  const list = APARTMENTS.filter((a) => a.house === houseId);
  return { count: list.length, from: list.length ? Math.min(...list.map((a) => a.price)) : 0 };
}

/* ---------- room types (pages under /floor-plans/[type]) ---------- */

export type RoomType = {
  slug: "studios" | "one-bedroom" | "two-bedroom" | "three-bedroom";
  rooms: number;
  bedrooms: number;
  name: string; // "1-bedroom flat"
  plural: string; // "1-bedroom flats"
  short: string; // "1 bedroom", used on chips
  suits: string;
  intro: string;
};

export const ROOM_TYPES: RoomType[] = [
  {
    slug: "studios",
    rooms: 0,
    bedrooms: 0,
    name: "Studio",
    plural: "Studios",
    short: "Studio",
    suits: "first-time buyers, students and people who want a flat to let",
    intro: "The kitchen, the sofa and the bed share one bright room. The bathroom is separate, there is a built-in wardrobe by the door, and two of the three plans have a glazed loggia.",
  },
  {
    slug: "one-bedroom",
    rooms: 2,
    bedrooms: 1,
    name: "1-bedroom flat",
    plural: "1-bedroom flats",
    short: "1 bedroom",
    suits: "couples and people who work from home",
    intro: "A bedroom with a door that closes, and a living room big enough for a table. Choose between an open-plan kitchen with a loggia and a separate kitchen with a balcony.",
  },
  {
    slug: "two-bedroom",
    rooms: 3,
    bedrooms: 2,
    name: "2-bedroom flat",
    plural: "2-bedroom flats",
    short: "2 bedrooms",
    suits: "families with one or two children",
    intro: "Two bedrooms, a bathroom, a separate toilet and a store room off the hall. Both plans sit on a corner of the house, so daylight comes from two sides.",
  },
  {
    slug: "three-bedroom",
    rooms: 4,
    bedrooms: 3,
    name: "3-bedroom flat",
    plural: "3-bedroom flats",
    short: "3 bedrooms",
    suits: "large families and anyone who needs a room to work in",
    intro: "The largest homes in the neighbourhood: three bedrooms, a bathroom and a shower room, and windows on two or three sides. One plan has a walk-in wardrobe.",
  },
];

export const roomTypeOf = (rooms: number) => ROOM_TYPES.find((t) => t.rooms === rooms) ?? ROOM_TYPES[0];
export const getRoomType = (slug: string) => ROOM_TYPES.find((t) => t.slug === slug);

export function statsOf(list: Apartment[]) {
  if (!list.length) return { count: 0, minPrice: 0, maxPrice: 0, minArea: 0, maxArea: 0, minPpm: 0 };
  return {
    count: list.length,
    minPrice: Math.min(...list.map((a) => a.price)),
    maxPrice: Math.max(...list.map((a) => a.price)),
    minArea: Math.min(...list.map((a) => a.area)),
    maxArea: Math.max(...list.map((a) => a.area)),
    minPpm: Math.min(...list.map((a) => pricePerM2(a))),
  };
}

export const byRooms = (rooms: number) => APARTMENTS.filter((a) => a.rooms === rooms);
export const byHouse = (id: string) => APARTMENTS.filter((a) => a.house === id);
export const getHouse = (id: string) => HOUSES.find((h) => h.id === id);
export const layoutsOf = (rooms: number) => LAYOUTS.filter((l) => l.rooms === rooms);

/** what each house looks like and holds; the facades match the aerial view and the drawings */
export const HOUSE_INFO: Record<string, { stage: 1 | 2 | 3; facade: string; ground: string; view: string }> = {
  "1": { stage: 1, facade: "white render on a pale brick base", ground: "a café and a pharmacy", view: "the boulevard and the sales pavilion" },
  "2": { stage: 1, facade: "white render on a pale brick base", ground: "a grocery shop and parcel lockers", view: "the courtyard and the playground" },
  "3": { stage: 2, facade: "sage green panels", ground: "a kindergarten for 120 children", view: "the sports ground and Park Avenue" },
  "4": { stage: 2, facade: "pale grey panels", ground: "a co-working room for residents", view: "the courtyard garden" },
  "5": { stage: 3, facade: "red brick", ground: "a bakery and a bicycle workshop", view: "the eco-trail and the meadows" },
  "6": { stage: 3, facade: "light stone", ground: "a fitness studio", view: "Blue Lake from the upper floors" },
};

/** share of the building work done, in %; update with each progress report */
export const HOUSE_PROGRESS: Record<string, number> = { "1": 96, "2": 93, "3": 71, "4": 66, "5": 38, "6": 31 };

/** the houses as you meet them walking from the lake to the boulevard */
export const FROM_THE_LAKE = ["6", "5", "4", "3", "2", "1"] as const;

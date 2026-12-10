import type { StaticImageData } from "next/image";
import plan2a from "@/assets/plans/plan-2room-a.png";
import plan2b from "@/assets/plans/plan-2room-b.png";
import plan3a from "@/assets/plans/plan-3room-a.png";
import plan3b from "@/assets/plans/plan-3room-b.png";
import plan4a from "@/assets/plans/plan-4room-a.png";
import plan4b from "@/assets/plans/plan-4room-b.png";
import planStudioA from "@/assets/plans/plan-studio-a.png";
import planStudioB from "@/assets/plans/plan-studio-b.png";
import planStudioWide from "@/assets/plans/plan-studio-wide.png";
import { monthlyPayment } from "./format";

export type Layout = {
  key: string;
  rooms: number; // 0 = studio
  baseArea: number;
  image: StaticImageData;
};

export const LAYOUTS: Layout[] = [
  { key: "studio-a", rooms: 0, baseArea: 25, image: planStudioA },
  { key: "studio-b", rooms: 0, baseArea: 26.5, image: planStudioB },
  { key: "studio-wide", rooms: 0, baseArea: 31, image: planStudioWide },
  { key: "2room-a", rooms: 2, baseArea: 55, image: plan2a },
  { key: "2room-b", rooms: 2, baseArea: 52, image: plan2b },
  { key: "3room-a", rooms: 3, baseArea: 75, image: plan3a },
  { key: "3room-b", rooms: 3, baseArea: 72, image: plan3b },
  { key: "4room-a", rooms: 4, baseArea: 115, image: plan4a },
  { key: "4room-b", rooms: 4, baseArea: 108, image: plan4b },
];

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

export const ADVANTAGES = [
  "CEILING FROM 3M",
  "TERRACE",
  "FINE FINISHING",
  "UNDERGROUND PARKING",
  "LOGGIA",
  "CONCIERGE",
  "DESIGNER FINISHING",
  "COURTYARD VIEW",
  "ROUGH FINISHING",
  "CORNER LAYOUT",
  "THREE-SIDED LAYOUT",
] as const;
export type Advantage = (typeof ADVANTAGES)[number];

export type Apartment = {
  id: number; // apartment number, also used in the URL
  house: string;
  floor: number;
  floors: number;
  rooms: number;
  euro: boolean;
  area: number;
  price: number;
  oldPrice?: number;
  keys: string;
  ceiling: number;
  finishing: "DESIGNER" | "FINE" | "ROUGH";
  planType: "STANDARD" | "CORNER" | "THREE-SIDED";
  advantages: Advantage[];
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
    const finishing = pick(["DESIGNER", "FINE", "ROUGH"] as const);
    const planType = layout.rooms >= 3 && rnd() > 0.5 ? (rnd() > 0.5 ? "THREE-SIDED" : "CORNER") : "STANDARD";

    const adv = new Set<Advantage>();
    if (ceiling >= 3) adv.add("CEILING FROM 3M");
    if (floor >= house.floors - 1 || rnd() > 0.7) adv.add("TERRACE");
    if (rnd() > 0.5) adv.add("LOGGIA");
    adv.add(finishing === "DESIGNER" ? "DESIGNER FINISHING" : finishing === "FINE" ? "FINE FINISHING" : "ROUGH FINISHING");
    if (rnd() > 0.45) adv.add("UNDERGROUND PARKING");
    if (rnd() > 0.6) adv.add("COURTYARD VIEW");
    if (rnd() > 0.7) adv.add("CONCIERGE");
    if (planType === "CORNER") adv.add("CORNER LAYOUT");
    if (planType === "THREE-SIDED") adv.add("THREE-SIDED LAYOUT");
    const advantages = ADVANTAGES.filter((a) => adv.has(a));

    counters[house.id] = (counters[house.id] ?? 0) + 1;
    const id = Number(house.id) * 1000 + floor * 10 + (counters[house.id] % 10);
    if (list.some((a) => a.id === id)) continue;

    const suitableFor =
      layout.rooms === 0
        ? ["Single", "Married couple"]
        : layout.rooms === 2
          ? ["Married couple", "Families with one child"]
          : layout.rooms === 3
            ? ["Families with one child", "Families with two children"]
            : ["Large families", "Home office"];

    list.push({
      id,
      house: house.id,
      floor,
      floors: house.floors,
      rooms: layout.rooms,
      euro: layout.rooms >= 2 && rnd() > 0.5,
      area,
      price,
      oldPrice: rnd() > 0.86 ? Math.round((price * 1.07) / 100) * 100 : undefined,
      keys: house.keys,
      ceiling,
      finishing,
      planType,
      advantages,
      layout,
      suitableFor,
    });
  }
  return list;
}

export const APARTMENTS: Apartment[] = build();

export const getApartment = (id: number) => APARTMENTS.find((a) => a.id === id);

export const roomsLabel = (rooms: number) => (rooms === 0 ? "Studio" : `${rooms} rooms`);
export const titleOf = (a: Apartment) => `${roomsLabel(a.rooms)}, ${String(a.area)} m²`;
export const headingOf = (a: Apartment) => `${a.rooms === 0 ? "STUDIO" : `${a.rooms}-ROOM FLAT`} № ${a.id}`;
export const pricePerM2 = (a: Pick<Apartment, "price" | "area">) => Math.round(a.price / a.area);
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

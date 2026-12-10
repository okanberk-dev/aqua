import { site } from "@/lib/site";

export type Cat = "school" | "kids" | "sport" | "shop" | "park" | "transport" | "health";

export const CATS: { key: Cat | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "school", label: "Schools" },
  { key: "kids", label: "Kindergartens" },
  { key: "shop", label: "Shops" },
  { key: "sport", label: "Sport" },
  { key: "park", label: "Parks" },
  { key: "health", label: "Health" },
  { key: "transport", label: "Transport" },
];

export const CAT_TITLE: Record<Cat, string> = {
  school: "Schools",
  kids: "Kindergartens",
  shop: "Shops and services",
  sport: "Sport",
  park: "Parks and nature",
  health: "Health",
  transport: "Transport",
};

export type Poi = { id: string; cat: Cat; x: number; y: number; name: string; min: number; note: string };

/** places around the neighbourhood; x/y are positions on the 1200×760 illustrated map, min = walking minutes */
export const POIS: Poi[] = [
  { id: "p1", cat: "school", x: 418, y: 238, name: "School № 5", min: 7, note: "State primary and secondary school, 1,100 pupils, safe crossing on Park Avenue." },
  { id: "p2", cat: "school", x: 742, y: 498, name: "Lyceum of Arts", min: 12, note: "Music, drawing and theatre classes after school." },
  { id: "p3", cat: "kids", x: 612, y: 452, name: "Kindergarten “Sunny”", min: 3, note: "Inside the neighbourhood, on the ground floor of House 3, for 120 children." },
  { id: "p4", cat: "kids", x: 300, y: 470, name: "Kindergarten “Bright”", min: 6, note: "Municipal kindergarten with a garden and a small pool." },
  { id: "p5", cat: "sport", x: 676, y: 242, name: "Fitness club & pool", min: 8, note: "25-metre pool, gym and group classes." },
  { id: "p6", cat: "sport", x: 930, y: 250, name: "City stadium", min: 14, note: "Running track, football pitches and winter ice rink." },
  { id: "p7", cat: "shop", x: 560, y: 300, name: "Supermarket", min: 2, note: "Open from 7:00 to 23:00, with home delivery." },
  { id: "p8", cat: "shop", x: 250, y: 190, name: "Riverside mall", min: 10, note: "Cinema, food court and 120 shops." },
  { id: "p9", cat: "park", x: 872, y: 560, name: "Blue Lake park", min: 9, note: "Promenade around the lake, beach, boat rental and picnic lawns." },
  { id: "p10", cat: "park", x: 1062, y: 640, name: "Eco-trail", min: 12, note: "A 6 km boardwalk loop through the meadows and the pine wood." },
  { id: "p11", cat: "transport", x: 478, y: 556, name: "Bus stop", min: 2, note: "Three bus routes to the city centre and the train station." },
  { id: "p12", cat: "transport", x: 760, y: 120, name: "Train station", min: 15, note: `Trains every 10 minutes at peak time – ${site.location.cityCentre}.` },
  { id: "p13", cat: "health", x: 330, y: 330, name: "Clinic", min: 6, note: "Family doctors, dentistry and a children’s department." },
];

export const ICON: Record<Cat, string> = {
  school: "M-6 -2 L0 -5 L6 -2 L0 1 Z M-4 -1 V3 C-2 5 2 5 4 3 V-1",
  kids: "M-5 4 V-1 H-1 V4 Z M1 4 V-4 H5 V4 Z M-5 -3 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0",
  shop: "M-5 -2 H5 L4 5 H-4 Z M-2.5 -2 V-3.5 a2.5 2.5 0 0 1 5 0 V-2",
  sport: "M-6 0 H6 M-4.5 -3 V3 M4.5 -3 V3 M-2.5 -1.5 V1.5 M2.5 -1.5 V1.5",
  park: "M0 -6 L5 2 H-5 Z M0 2 V6",
  transport: "M-5 -5 H5 V3 H-5 Z M-5 -1 H5 M-3 5 V3 M3 5 V3",
  health: "M-1.5 -5 H1.5 V-1.5 H5 V1.5 H1.5 V5 H-1.5 V1.5 H-5 V-1.5 H-1.5 Z",
};

export const TRAVEL = [
  { mode: "Train", time: "15 min", text: "From Larkmere station to the city centre, trains every 10 minutes at peak time." },
  { mode: "Bus", time: "25 min", text: "Routes 12, 31 and 47 stop 2 minutes from the neighbourhood." },
  { mode: "Bicycle", time: "30 min", text: "A protected cycle lane runs along the Coastal Highway into town." },
  { mode: "Car", time: "20 min", text: "Coastal Highway, then the ring road. Underground parking under every house." },
];

export const HIGHLIGHTS = [
  { value: "9 min", label: "walk to the Blue Lake promenade and beach" },
  { value: "12 ha", label: "of parks and meadows within a 15-minute walk" },
  { value: "6 km", label: "boardwalk eco-trail through the meadows and pine wood" },
  { value: "3 min", label: "to the kindergarten inside the neighbourhood" },
];

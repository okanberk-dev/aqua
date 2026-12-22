import { ROOM_TYPES, byRooms, statsOf } from "@/lib/apartments";
import { cap, money, plural } from "@/lib/format";
import { site } from "@/lib/site";
import type { QA } from "./purchase";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** <title>, up to 43 characters: the site name is added */
  metaTitle: string;
  description: string;
  date: string; // ISO
  updated?: string; // ISO
  tag: string;
  /** the answer in short: shown first, quoted by search engines and assistants */
  lead: string;
  body: Block[];
  faq?: QA[];
  related: { href: string; label: string }[];
};

const typeRows = ROOM_TYPES.map((t) => {
  const s = statsOf(byRooms(t.rooms));
  return [t.plural, `${Math.floor(s.minArea)}–${Math.ceil(s.maxArea)}\u00a0m²`, money(s.minPrice), cap(t.suits)];
});

export const POSTS: Post[] = [
  {
    slug: "how-to-choose-a-layout",
    title: "How to choose a layout that still fits in ten years",
    metaTitle: "How to choose a flat layout",
    description: "Studio or one, two or three bedrooms? How to choose a flat layout by who lives in it, what to check on a floor plan, and what each size costs.",
    date: "2026-11-20",
    updated: "2026-12-22",
    tag: "Choosing",
    lead: "Choose a layout by the people, not by the square metres: count who will sleep in the home over the next ten years, add a place to work if anyone needs one, and only then compare prices. A plan that fits today but not in three years is the most expensive one.",
    body: [
      { type: "h2", text: "Start with the next ten years" },
      { type: "p", text: "Most people move every seven to ten years. Before you compare prices, write down who will live in the home during that time: a partner, children, a parent, a guest who stays for a month. Then add what they need a door for. A child’s sleep and a video call do not share a room well." },
      { type: "h2", text: "What each size is good for" },
      { type: "table", head: ["Type", "Area", "Price from", "Suits"], rows: typeRows },
      { type: "h2", text: "Five things to check on a floor plan" },
      {
        type: "list",
        items: [
          "Daylight. Find the windows first. A flat on a corner gets light from two sides, a three-sided one from morning to evening.",
          "The kitchen. Open to the living room it is sociable and makes a small flat feel larger. Behind a door it keeps smells and noise in.",
          "Storage. A wardrobe in the hall saves a whole cupboard in the bedroom.",
          "The second toilet. From two bedrooms up, it makes mornings much calmer.",
          "Outdoor space. A loggia with glazing works from March to November, an open balcony mostly in summer.",
        ],
      },
      { type: "tip", text: "Press Compare on up to four homes and see area, floor, price per m² and finish side by side." },
      { type: "h2", text: "Floor and view" },
      { type: "p", text: "Lower floors are quicker to reach and usually cheaper. Upper floors have more light and longer views: from about the 8th floor of Houses 5 and 6 you look over Blue Lake. If you have a pram or a dog, the time you spend waiting for the lift counts too." },
      { type: "h2", text: "Check it with furniture" },
      { type: "p", text: "Every plan on this site is drawn with furniture at real size and at the same scale as its neighbours. Measure your sofa and your bed, then look for the free floor that is left. You need about 70 cm to walk past a piece of furniture and 90 cm in front of a wardrobe." },
    ],
    faq: [
      { q: "How big should a flat be for two people?", a: "A 1-bedroom flat of 50 to 57 m² is comfortable for two, including one person working from home. A studio works if you are out most of the day." },
      { q: "Is an open-plan kitchen better?", a: "It is better for small flats and for people who cook together. Choose a separate kitchen if someone sleeps or works in the living room." },
    ],
    related: [
      { href: "/floor-plans", label: "All floor plans" },
      { href: "/apartments", label: "All homes for sale" },
      { href: "/compare", label: "Compare homes" },
    ],
  },
  {
    slug: "buying-off-plan-guide",
    title: "Buying off-plan: what happens between the reservation and the keys",
    metaTitle: "Buying off-plan, step by step",
    description: "How buying a flat that is still being built works: reservation, contract, escrow, building stages, the inspection before handover and what to check.",
    date: "2026-10-28",
    updated: "2026-12-22",
    tag: "Buying",
    lead: "Buying off-plan means signing for a home before the house is finished. You reserve it, sign a purchase agreement, and pay into an escrow account that the developer cannot touch until the handover. In return you usually get a lower price and a wider choice.",
    body: [
      { type: "h2", text: "The order of events" },
      {
        type: "steps",
        items: [
          "Reservation. Free of charge, it holds the home and its price for 3 days. Use them to talk to a bank, read the documents and visit the show flat.",
          "Contract. You sign a purchase agreement. It names the home, the price, the finish and the date by which the house must be ready.",
          "Escrow. You pay into an account at a partner bank, at once or in parts. The money stays there until the house is finished.",
          "Building. You wait, and follow the work in the quarterly photo reports.",
          "Inspection. You walk through the finished home with an engineer and list anything that is not right.",
          "Keys. Defects are fixed, you sign the handover certificate and move in.",
        ],
      },
      { type: "h2", text: "What protects your money" },
      { type: "p", text: "The escrow account does. The bank holds your payment and releases it to the developer only after the house is completed and handed over. If the house is not finished, the money is still at the bank." },
      { type: "h2", text: "How the building stages work" },
      { type: "p", text: `${site.name} is built in three stages of two houses each. Houses 1 and 2 come first, with keys in Q4 2026; Houses 3 and 4 follow in Q2 2027 and Houses 5 and 6 in Q4 2027. A later stage means a longer wait, more time to pay in instalments, and the highest discount for paying in full.` },
      { type: "h2", text: "What to check at the inspection" },
      {
        type: "list",
        items: [
          "Walls and floors: put a long level against them.",
          "Windows and balcony doors: open and close every one, and hold a hand to the seals.",
          "Water: run all taps at once and check the drains.",
          "Electricity: test every socket with a phone charger.",
          "Ventilation: a sheet of paper should stick to the grille.",
        ],
      },
      { type: "p", text: "Defects are fixed before you sign the certificate. After that the warranty covers the building for 5 years and heating, plumbing and electrics for 3 years." },
      { type: "tip", text: "Ask for the planning consent, the building permit and the project declaration before you sign. The documents page lists them all." },
    ],
    faq: [
      { q: "Is it safe to buy a flat that is not built yet?", a: "It is safe when your payment goes into an escrow account: the bank keeps it until the house is finished and handed over. Avoid paying a developer directly before completion." },
      { q: "Can I sell the flat before I get the keys?", a: "Your purchase agreement says whether and how you can pass it on. Read that clause before you sign, and ask the sales office about anything unclear." },
    ],
    related: [
      { href: "/progress", label: "Building progress" },
      { href: "/documents", label: "Documents" },
      { href: "/purchase", label: "Ways to pay" },
    ],
  },
  {
    slug: "blue-lake-neighbourhood-guide",
    title: "Living at Blue Lake: a neighbourhood guide",
    metaTitle: "Living at Blue Lake, Larkmere",
    description: "What is around AQUA Residence in Larkmere: the lake promenade, the eco-trail, schools, shops and sport, with walking times and the way into town.",
    date: "2026-09-15",
    updated: "2026-12-22",
    tag: "Neighbourhood",
    lead: `${site.name} stands between the town and the water. Nine minutes on foot in one direction is the Blue Lake promenade; fifteen in the other is the train that reaches the city centre in another fifteen. Shops, a clinic and a kindergarten are closer than either.`,
    body: [
      { type: "h2", text: "The lake" },
      { type: "p", text: "The promenade starts nine minutes from the courtyard. There is a sandy beach, boats for hire in summer, picnic lawns, and a 3 km path around the water that runners like early in the morning." },
      { type: "h2", text: "The eco-trail" },
      { type: "p", text: "A 6 km loop of boardwalk runs through the meadows and the pine wood. It begins 12 minutes from the courtyard, is flat all the way, lit in the evening and wide enough for a pram. Allow an hour and a half at walking pace." },
      { type: "h2", text: "Everyday errands" },
      {
        type: "table",
        head: ["Place", "On foot", "Good to know"],
        rows: [
          ["Supermarket", "2 min", "Open from 7:00 to 23:00, delivers"],
          ["Bus stop", "2 min", "Routes 12, 31 and 47"],
          ["Kindergarten Sunny", "3 min", "In House 3, 120 children"],
          ["Clinic", "6 min", "Family doctors, dentists, a children’s department"],
          ["School No. 5", "7 min", "Safe crossing on Park Avenue"],
          ["Riverside mall", "10 min", "Cinema, food court, 120 shops"],
        ],
      },
      { type: "h2", text: "Sport" },
      { type: "p", text: "The fitness club, 8 minutes away, has a 25-metre pool, a gym and group classes. The city stadium is 14 minutes away: a running track and football pitches, with an ice rink in winter. In the neighbourhood itself, the sports ground sits in the middle of the courtyard." },
      { type: "h2", text: "Getting into town" },
      { type: "p", text: "The train is the quickest way: 15 minutes to the city centre, every 10 minutes at peak time. A car takes about 20 minutes, the bus 25, and a bicycle 30 on a protected lane along the Coastal Highway." },
    ],
    faq: [
      { q: "How far is Blue Lake from AQUA Residence?", a: "Nine minutes on foot to the promenade and the beach." },
      { q: "Can I live there without a car?", a: "Yes. Shops, a clinic, schools and the bus are within 10 minutes on foot, and the train station is 15 minutes away." },
    ],
    related: [
      { href: "/location", label: "Location and map" },
      { href: "/genplan", label: "Site plan" },
      { href: "/apartments", label: "Homes for sale" },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

const textOf = (b: Block) => (b.type === "list" || b.type === "steps" ? b.items.join(" ") : b.type === "table" ? b.rows.flat().join(" ") : b.text);
export const wordsOf = (p: Post) => [p.lead, ...p.body.map(textOf), ...(p.faq ?? []).flatMap((x) => [x.q, x.a])].join(" ").split(/\s+/).length;
/** reading time at 220 words a minute: "3 minutes" */
export const readTime = (p: Post) => plural(Math.max(1, Math.round(wordsOf(p) / 220)), "minute");
/** anchor of a heading */
export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

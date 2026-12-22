/**
 * Texts for the pictures shown when a page is shared (1200 × 630). They are drawn from the same
 * data as the pages in app/social/[file]/route.tsx and are referred to by their key.
 */
import { APARTMENTS, HOUSES, ROOM_TYPES, byHouse, byRooms, maxPrice, minPrice, nameOf, statsOf, titleOf } from "./apartments";
import { POSTS } from "./content/journal";
import { METHODS } from "./content/purchase";
import { money } from "./format";
import { site } from "./site";

export const SOCIAL_SIZE = { width: 1200, height: 630 };

export type Card = {
  title: string;
  text: string;
  /** what is drawn: the row of houses, the row as far as it is built, the lake, four plans, one house, or one home with its plan */
  art: { kind: "row"; rooms?: number } | { kind: "building" } | { kind: "lake" } | { kind: "plans" } | { kind: "house"; id: string } | { kind: "home"; id: number };
  alt: string;
};

const row = (title: string, text: string, rooms?: number): Card => ({
  title,
  text,
  art: { kind: "row", rooms },
  alt: `${title}. Drawing of the six houses of ${site.name} at dusk; every lit window is a home for sale.`,
});

const scene = (kind: "building" | "lake" | "plans", title: string, text: string): Card => ({
  title,
  text,
  art: { kind },
  alt: `${title}. ${
    {
      building: `Drawing of the six houses of ${site.name}, each as far as it is built.`,
      lake: "Drawing of Blue Lake at dusk with a sailing boat and two houses on the shore.",
      plans: "Four floor plans side by side at one scale, from a studio to a 3-bedroom flat.",
    }[kind]
  }`,
});

/** the guides, by their slug */
const GUIDE_ART: Record<string, "building" | "lake" | "plans"> = {
  "how-to-choose-a-layout": "plans",
  "buying-off-plan-guide": "building",
  "blue-lake-neighbourhood-guide": "lake",
};

export const CARDS: Record<string, Card> = {
  home: row("Homes by Blue Lake", `${APARTMENTS.length} studios and flats in Larkmere, from ${money(minPrice)}`),
  apartments: row(`${APARTMENTS.length} homes for sale`, `Studios to 3-bedroom flats, ${money(minPrice)} to ${money(maxPrice)}`),
  prices: row("Price list", `All ${APARTMENTS.length} homes with area, floor and price`),
  "floor-plans": scene("plans", "Floor plans", "Nine plans at one scale, from studios to 3-bedroom flats"),
  genplan: row("Site plan", "Six houses, three stages, one car-free courtyard"),
  location: scene("lake", "Location", "Nine minutes on foot to Blue Lake, 15\u00a0by\u00a0train into town"),
  purchase: row("Ways to pay", "Mortgage from 3%, instalments without interest, trade-in"),
  progress: scene("building", "Building progress", "What is built, and when each house gets its keys"),
  about: row("About the developer", `${site.developer.name}, building since ${site.developer.founded}`),
  faq: row("Questions and answers", "Prices, keys, mortgages, parking and schools"),
  contacts: row("Contacts", `Come and see the show flats. ${site.hours.label}`),
  documents: row("Documents", "Permits, contracts and warranty terms"),
  journal: row("Journal", "Guides to choosing, buying and living here"),
  privacy: row("Privacy", "What we store and why"),
  saved: row("Your homes", "Saved and compared in this browser"),
  ...Object.fromEntries(
    ROOM_TYPES.map((t) => {
      const s = statsOf(byRooms(t.rooms));
      return [`type-${t.slug}`, row(t.plural, `${s.count} for sale, from ${money(s.minPrice)}`, t.rooms)];
    }),
  ),
  ...Object.fromEntries(METHODS.map((m) => [`purchase-${m.slug}`, row(m.title, m.sub)])),
  ...Object.fromEntries(POSTS.map((p) => [`journal-${p.slug}`, scene(GUIDE_ART[p.slug] ?? "building", p.title, "A guide for home buyers")])),
  ...Object.fromEntries(
    HOUSES.map((h): [string, Card] => {
      const s = statsOf(byHouse(h.id));
      return [
        `house-${h.id}`,
        {
          title: `House ${h.id}`,
          text: `${h.floors} floors, ${s.count} homes for sale from ${money(s.minPrice)}, keys\u00a0${h.keys.replace(" ", "\u00a0")}`,
          art: { kind: "house", id: h.id },
          alt: `Drawing of House ${h.id} with ${h.floors} floors; the lit windows are its ${s.count} homes for sale.`,
        },
      ];
    }),
  ),
  ...Object.fromEntries(
    APARTMENTS.map((a): [string, Card] => [
      `home-${a.id}`,
      {
        title: titleOf(a),
        text: `${money(a.price)}. House ${a.house}, floor ${a.floor}`,
        art: { kind: "home", id: a.id },
        alt: `Floor plan of ${nameOf(a).toLowerCase()}: ${titleOf(a)}, ${money(a.price)}.`,
      },
    ]),
  ),
};

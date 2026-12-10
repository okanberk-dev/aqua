import { APARTMENTS, HOUSES, maxPrice, minArea, maxArea, minPrice, mortgageFrom, statsOf, byRooms, ROOM_TYPES } from "@/lib/apartments";
import { money } from "@/lib/format";
import { site, fullAddress } from "@/lib/site";
import type { QA } from "./purchase";

const keys = [...new Set(HOUSES.map((h) => h.keys))].join(", ");
const typePrices = ROOM_TYPES.map((t) => `${t.plural.toLowerCase()} from ${money(statsOf(byRooms(t.rooms)).minPrice)}`).join(", ");

export const FAQ_GROUPS: { id: string; title: string; items: QA[] }[] = [
  {
    id: "project",
    title: "About the project",
    items: [
      {
        q: `What is ${site.name}?`,
        a: `${site.name} is a new residential neighbourhood of ${HOUSES.length} houses (9 to 14 floors) by Blue Lake in ${site.location.city}. It has car-free courtyards, its own kindergarten, shops on the ground floors and underground parking. It is built by ${site.developer.name}.`,
      },
      {
        q: `Where is ${site.name} located?`,
        a: `At ${fullAddress}. The Blue Lake promenade is a 9-minute walk away and the train station 15 minutes on foot; ${site.location.cityCentre}.`,
      },
      {
        q: "When will the houses be completed?",
        a: `Construction is split into three stages. Keys are handed over in ${keys}: Houses 1–2 in Q4 2026, Houses 3–4 in Q2 2027 and Houses 5–6 in Q4 2027.`,
      },
      {
        q: "Who is the developer?",
        a: `${site.developer.name}, founded in ${site.developer.founded}. The company has delivered ${site.developer.homesDelivered.toLocaleString("en-GB")} homes in ${site.developer.projects} projects.`,
      },
    ],
  },
  {
    id: "apartments",
    title: "Apartments and prices",
    items: [
      {
        q: "How much does an apartment cost?",
        a: `Prices start at ${money(minPrice)} and go up to ${money(maxPrice)}. By type: ${typePrices}.`,
      },
      {
        q: "What sizes are available?",
        a: `${APARTMENTS.length} apartments are on sale now, from ${minArea} m² studios to ${maxArea} m² 3-bedroom flats. Ceilings are 2.85 m, or 3.05 m in apartments marked “ceiling from 3 m”.`,
      },
      {
        q: "Are the apartments sold with finishing?",
        a: "Yes, you can choose between three options: rough finishing (walls and floors ready for your own design), fine finishing (ready to move in) and designer finishing (by our interior architects, with built-in furniture in the kitchen and hallway).",
      },
      {
        q: "What is a “euro” layout?",
        a: "In a euro layout the kitchen is part of a large living room. A euro 1-bedroom flat therefore has a bedroom plus a kitchen-living room, which makes better use of the area.",
      },
      {
        q: "Can I reserve an apartment?",
        a: "Yes. A reservation is free and holds the apartment and its price for 3 days. Use the “Book” button on any apartment page or call the sales office.",
      },
    ],
  },
  {
    id: "buying",
    title: "Buying and mortgage",
    items: [
      {
        q: "Can I buy with a mortgage?",
        a: `Yes, with 8 partner banks. Rates start at 3% a year, the down payment at 15% and the term is up to 30 years. For the lowest-priced apartment the payment starts at about ${money(mortgageFrom(minPrice))} a month.`,
      },
      {
        q: "Is there an installment plan?",
        a: "Yes, interest-free until the keys are handed over. The first payment is at least 20% of the price; the rest is paid in equal monthly instalments.",
      },
      {
        q: "Can I use my current home as payment?",
        a: "Yes, through trade-in. We value your home for free, sell it in about 30 days and keep the price of the new apartment fixed in the meantime.",
      },
      {
        q: "Is my money protected while the house is being built?",
        a: "Yes. Payments go into an escrow account at a partner bank. The developer receives the money only after the house is completed and handed over.",
      },
      {
        q: "Can I buy without visiting the office?",
        a: "Yes. We offer a video tour of the show flat, an electronic signature and payment into a protected escrow account.",
      },
    ],
  },
  {
    id: "living",
    title: "Living in AQUA",
    items: [
      {
        q: "Is there parking?",
        a: "Yes. Every house has an underground car park with lift access, plus storage rooms and a room for bicycles and prams. Courtyards are car-free.",
      },
      {
        q: "Are there schools and kindergartens nearby?",
        a: "A kindergarten for 120 children is on the ground floor of House 3 (3 minutes on foot). School № 5 is a 7-minute walk away and the Lyceum of Arts 12 minutes.",
      },
      {
        q: "Are pets allowed?",
        a: "Yes. There is a dog-walking area at the edge of the park and a pet wash room in House 2.",
      },
      {
        q: "Is the neighbourhood accessible?",
        a: "Yes. All entrances are at ground level, lifts go down to the car park, and paths through the courtyards have no steps.",
      },
    ],
  },
];

export const ALL_FAQ: QA[] = FAQ_GROUPS.flatMap((g) => g.items);

/** a short selection for the home page */
export const HOME_FAQ: QA[] = [FAQ_GROUPS[0].items[0], FAQ_GROUPS[0].items[1], FAQ_GROUPS[1].items[0], FAQ_GROUPS[0].items[2], FAQ_GROUPS[2].items[0]];

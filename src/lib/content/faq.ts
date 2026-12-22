import { APARTMENTS, HOUSES, ROOM_TYPES, byRooms, maxArea, maxPrice, minArea, minPrice, mortgageFrom, statsOf } from "@/lib/apartments";
import { money } from "@/lib/format";
import { fullAddress, site } from "@/lib/site";
import type { QA } from "./purchase";

const typePrices = ROOM_TYPES.map((t) => `${t.plural.toLowerCase()} from ${money(statsOf(byRooms(t.rooms)).minPrice)}`).join(", ");

/** The first sentence of every answer stands on its own: that is the part people and assistants quote. */
export const FAQ_GROUPS: { id: string; title: string; items: QA[] }[] = [
  {
    id: "project",
    title: "The neighbourhood",
    items: [
      {
        q: `What is ${site.name}?`,
        a: `${site.name} is a new neighbourhood of ${HOUSES.length} houses, 9 to 14 floors tall, by Blue Lake in ${site.location.city}. Its courtyards are free of cars, and it has its own kindergarten, shops on the ground floors and underground parking. The developer is ${site.developer.name}.`,
      },
      {
        q: `Where is ${site.name}?`,
        a: `At ${fullAddress}. The Blue Lake promenade is 9 minutes away on foot and the train station 15 minutes; from there it is ${site.location.cityCentre}.`,
      },
      {
        q: "When will the houses be finished?",
        a: "Between Q4 2026 and Q4 2027, in three stages. Keys for Houses 1 and 2 are due in Q4 2026, for Houses 3 and 4 in Q2 2027, and for Houses 5 and 6 in Q4 2027.",
      },
      {
        q: "Who is the developer?",
        a: `${site.developer.name}, founded in ${site.developer.founded}. The company has handed over ${site.developer.homesDelivered.toLocaleString("en-GB")} homes in ${site.developer.projects} projects.`,
      },
    ],
  },
  {
    id: "homes",
    title: "Homes and prices",
    items: [
      {
        q: "How much does a home cost?",
        a: `Prices run from ${money(minPrice)} to ${money(maxPrice)}. By type: ${typePrices}. The price list shows all ${APARTMENTS.length} homes.`,
      },
      {
        q: "What sizes are there?",
        a: `From ${minArea} m² studios to ${maxArea} m² 3-bedroom flats; ${APARTMENTS.length} homes are for sale now. Ceilings are 2.85 m, or 3.05 m in homes marked “3 m ceilings”.`,
      },
      {
        q: "Do the homes come finished?",
        a: "Most do. Each home has one of three finishes: designer (by our interior architects, with fitted furniture in the kitchen and hallway), ready to move in, or shell, with level walls and floors for your own design.",
      },
      {
        q: "What is an open-plan kitchen layout?",
        a: "The kitchen is part of the living room, so a 1-bedroom flat has a bedroom and one large shared room. Plans with a separate kitchen are available too, for one, two and three bedrooms.",
      },
      {
        q: "Can I reserve a home?",
        a: "Yes, free of charge. A reservation holds the home and its price for 3 days. Use “Reserve for 3 days” on the page of the home, or call the sales office.",
      },
    ],
  },
  {
    id: "buying",
    title: "Buying and mortgages",
    items: [
      {
        q: "Can I buy with a mortgage?",
        a: `Yes, from eight partner banks. Rates start at 3% a year, the deposit is at least 15% and the term is up to 30 years. For the lowest-priced home the monthly payment is about ${money(mortgageFrom(minPrice))}.`,
      },
      {
        q: "Can I pay in instalments?",
        a: "Yes, without interest until the keys. You pay at least 20% when you sign and the rest in equal monthly parts, over up to 24 months.",
      },
      {
        q: "Can I use my current home as payment?",
        a: "Yes, with the trade-in. We value your home for free, sell it in about 30 days and hold the price of the new one in the meantime.",
      },
      {
        q: "Is there a discount for paying in full?",
        a: "Yes, up to 7%, depending on the house. The full 7% applies in Houses 5 and 6. The list price itself is the same for every way to pay.",
      },
      {
        q: "Is my money safe while the house is being built?",
        a: "Yes. Every payment goes into an escrow account at a partner bank, and the developer receives it only after the house is finished and handed over.",
      },
      {
        q: "Can I buy without visiting the office?",
        a: "Yes. You see the show flat on a video call, sign with an electronic signature and pay into the escrow account.",
      },
    ],
  },
  {
    id: "living",
    title: "Living here",
    items: [
      {
        q: "Is there parking?",
        a: "Yes, underground. Every house has a car park you reach by lift, plus storage rooms and a room for bicycles and prams. The courtyards have no cars.",
      },
      {
        q: "Are there schools and kindergartens nearby?",
        a: "Yes. The kindergarten Sunny, for 120 children, is on the ground floor of House 3, a 3-minute walk. School No. 5 is 7 minutes away and the Lyceum of Arts 12 minutes.",
      },
      {
        q: "Are pets allowed?",
        a: "Yes. There is a dog-walking area at the edge of the park and a room for washing dogs in House 2.",
      },
      {
        q: "Is the neighbourhood step-free?",
        a: "Yes. All entrances are at ground level, lifts go down to the car park and the courtyard paths have no steps.",
      },
    ],
  },
];

export const ALL_FAQ: QA[] = FAQ_GROUPS.flatMap((g) => g.items);

/** a short selection for the home page */
export const HOME_FAQ: QA[] = [FAQ_GROUPS[1].items[0], FAQ_GROUPS[0].items[2], FAQ_GROUPS[1].items[2], FAQ_GROUPS[2].items[4], FAQ_GROUPS[3].items[0], FAQ_GROUPS[3].items[1]];

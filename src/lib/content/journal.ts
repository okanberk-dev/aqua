import type { StaticImageData } from "next/image";
import balcony from "@/assets/photos/balcony.jpg";
import construction from "@/assets/photos/construction.jpg";
import horizon from "@/assets/photos/horizon.jpg";
import { ROOM_TYPES, statsOf, byRooms } from "@/lib/apartments";
import { area, money } from "@/lib/format";
import { site } from "@/lib/site";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  readMin: number;
  tag: string;
  image: StaticImageData;
  imageAlt: string;
  lead: string;
  body: Block[];
  related: { href: string; label: string }[];
};

const typeLines = ROOM_TYPES.map((t) => {
  const s = statsOf(byRooms(t.rooms));
  return `${t.plural}: ${area(Math.floor(s.minArea))}–${area(Math.ceil(s.maxArea))}, from ${money(s.minPrice)} – best for ${t.suits}.`;
});

export const POSTS: Post[] = [
  {
    slug: "how-to-choose-a-layout",
    title: "How to choose the right layout for your household",
    description: "Studio, 1, 2 or 3 bedrooms? A practical guide to choosing an apartment layout by lifestyle, budget and plans for the next ten years.",
    date: "2026-11-20",
    readMin: 6,
    tag: "Guides",
    image: balcony,
    imageAlt: "A furnished terrace with a sofa and a tea table",
    lead: "The right layout is less about square metres and more about how you live: who sleeps where, where you work, how often guests stay. Here is how we help buyers decide.",
    body: [
      { type: "h2", text: "Start with the next ten years, not the next one" },
      { type: "p", text: "Most people move every 7–10 years. Before comparing prices, write down who will live in the home in that period: a partner, children, a parent, a home office. A layout that fits today but not in three years is the most expensive one." },
      { type: "h2", text: "What each type is good for" },
      { type: "list", items: typeLines },
      { type: "h2", text: "Five things to check on a floor plan" },
      {
        type: "list",
        items: [
          "Daylight: corner and three-sided layouts get light from two or three directions.",
          "Storage: a wardrobe niche in the hallway saves a whole cupboard in the bedroom.",
          "Kitchen-living room: in “euro” layouts the kitchen is part of the living room – great for families who cook together.",
          "Bathrooms: from two bedrooms, a second toilet makes mornings much calmer.",
          "Outdoor space: a loggia or terrace is an extra room for half the year.",
        ],
      },
      { type: "tip", text: "Use the “Compare” button on apartment cards to put up to four layouts side by side – area, floor, price per m² and advantages." },
      { type: "h2", text: "Floor and view" },
      { type: "p", text: "Lower floors are quicker to reach and usually cheaper; upper floors have better views and more light. In AQUA, apartments above the 8th floor of Houses 5 and 6 look over Blue Lake." },
    ],
    related: [
      { href: "/floor-plans", label: "All floor plans" },
      { href: "/compare", label: "Compare apartments" },
      { href: "/apartments", label: "Apartment catalogue" },
    ],
  },
  {
    slug: "buying-off-plan-guide",
    title: "Buying off-plan: stages, keys and payments explained",
    description: "How buying an apartment in a building under construction works: reservation, escrow, construction stages, handover of keys and what to check.",
    date: "2026-10-28",
    readMin: 7,
    tag: "Buying",
    image: construction,
    imageAlt: "A completed courtyard between the first houses of the neighbourhood",
    lead: "Buying before a house is finished usually means a better price and a wider choice of apartments. It also raises questions: is the money safe, what if construction is delayed, when do I get the keys?",
    body: [
      { type: "h2", text: "1. Reservation" },
      { type: "p", text: "A free reservation holds the apartment and its price for 3 days. During that time you can talk to a bank, check documents and visit the show flat." },
      { type: "h2", text: "2. Contract and escrow" },
      { type: "p", text: "You sign a purchase agreement and pay into an escrow account at a partner bank. The developer cannot use that money until the house is completed and handed over – this protects you if anything goes wrong." },
      { type: "h2", text: "3. Construction stages" },
      { type: "p", text: `${site.name} is built in three stages, two houses each. You can follow each stage on the construction progress page, with a photo report every quarter.` },
      { type: "h2", text: "4. Handover" },
      {
        type: "list",
        items: [
          "You receive an invitation to inspect the apartment.",
          "Together with an engineer you check walls, windows, plumbing and electrics.",
          "Any defects are fixed before you sign the handover certificate.",
          "You get the keys and the warranty documents: 5 years on the building, 3 years on engineering systems.",
        ],
      },
      { type: "tip", text: "Ask for the planning consent, the building permit and the project declaration before you sign. They are listed on our Documents page." },
    ],
    related: [
      { href: "/progress", label: "Construction progress" },
      { href: "/documents", label: "Project documents" },
      { href: "/purchase", label: "Ways to purchase" },
    ],
  },
  {
    slug: "blue-lake-neighbourhood-guide",
    title: "Life at Blue Lake: a neighbourhood guide",
    description: "What is around AQUA Residence: the lake promenade, the eco-trail, schools, shops, sport and how long it takes to reach the city centre.",
    date: "2026-09-15",
    readMin: 5,
    tag: "Neighbourhood",
    image: horizon,
    imageAlt: "Meadows and the horizon at sunset near Blue Lake",
    lead: `${site.name} sits between the town and the water. Ten minutes on foot in one direction is the Blue Lake promenade; fifteen in the other is the train to the city.`,
    body: [
      { type: "h2", text: "The lake" },
      { type: "p", text: "The Blue Lake promenade is a 9-minute walk away: a sandy beach, boat rental in summer and a 3 km path around the water that is popular with runners." },
      { type: "h2", text: "The eco-trail" },
      { type: "p", text: "A 6 km boardwalk loop through the meadows and the pine wood starts 12 minutes from the courtyard. It is flat, lit in the evening and suitable for prams." },
      { type: "h2", text: "Everyday life" },
      {
        type: "list",
        items: [
          "Supermarket – 2 minutes, open 7:00–23:00.",
          "Kindergarten “Sunny” – inside the neighbourhood, House 3.",
          "School № 5 – 7 minutes, with a safe crossing on Park Avenue.",
          "Clinic – 6 minutes.",
          "Riverside mall with a cinema – 10 minutes.",
        ],
      },
      { type: "h2", text: "Getting to town" },
      { type: "p", text: `By train: ${site.location.cityCentre}. By bus: 25 minutes. By bike: 30 minutes on a protected lane along the Coastal Highway.` },
    ],
    related: [
      { href: "/location", label: "Location and map" },
      { href: "/genplan", label: "General plan" },
      { href: "/apartments", label: "Choose an apartment" },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const wordsOf = (p: Post) =>
  [p.lead, ...p.body.flatMap((b) => (b.type === "list" ? b.items : [b.text]))].join(" ").split(/\s+/).length;

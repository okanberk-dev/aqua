/**
 * Site-wide content. Edit brand name, location, contacts and offices here:
 * every page, the structured data (JSON-LD) and llms.txt read from this file.
 *
 * NOTE: the project, the town and all contacts below are FICTIONAL placeholders.
 * Replace them with real data before going live. `geo` stays null until real
 * coordinates are known; nothing is published for the map position until then.
 */
export const site = {
  brand: "AQUA",
  name: "AQUA Residence",
  year: 2026,
  /** shown as "Updated" on content pages and used in the sitemap and the structured data */
  updatedAt: "2026-12-22",
  description:
    "AQUA Residence is a lakeside neighbourhood of six houses around car-free courtyards by Blue Lake in Larkmere: studios to 3-bedroom flats, first keys in Q4 2026.",
  developer: {
    name: "AQUA Development",
    founded: 2009,
    homesDelivered: 4200,
    projects: 7,
  },
  location: {
    district: "Blue Lake",
    city: "Larkmere",
    region: "Larkmere",
    streetAddress: "1 Lakeshore Drive",
    postalCode: "LK1 4AQ",
    country: "GB",
    countryName: "United Kingdom",
    /** fill in real coordinates, e.g. { lat: 51.5, lng: -0.12 } */
    geo: null as { lat: number; lng: number } | null,
    cityCentre: "15 minutes by train to the city centre",
  },
  // 020 7946 0xxx is reserved by Ofcom for fiction; replace with the real number
  phone: { display: "+44 20 7946 0321", href: "tel:+442079460321" },
  email: "hello@aqua.example",
  hours: { label: "Every day, 10:00 to 20:00", opens: "10:00", closes: "20:00" },
  offices: [
    {
      id: "pavilion",
      name: "Sales pavilion",
      street: "1 Lakeshore Drive",
      note: "On site, next to House 1. This is where you see the show flats and start a walk around the courtyard.",
    },
    {
      id: "city",
      name: "City office",
      street: "4 Central Avenue, Office 507",
      note: "Five minutes from the central station. Come here to sign contracts and talk about a mortgage.",
    },
    {
      id: "showroom",
      name: "Showroom",
      street: "1 Park Lane, Floor 2",
      note: "Flooring, tiles and doors to touch, and a 1:200 model of the neighbourhood.",
    },
  ],
  social: [] as { name: string; href: string }[],
  disclaimer: "Information on this website is for guidance only and does not form part of an offer or contract.",
} as const;

/** the header */
export const nav = [
  { href: "/apartments", label: "Homes" },
  { href: "/floor-plans", label: "Floor plans" },
  { href: "/genplan", label: "Site plan" },
  { href: "/location", label: "Location" },
  { href: "/purchase", label: "Buying" },
  { href: "/progress", label: "Progress" },
  { href: "/contacts", label: "Contacts" },
] as const;

/** second group of the phone menu */
export const moreNav = [
  { href: "/prices", label: "Price list" },
  { href: "/about", label: "About the developer" },
  { href: "/faq", label: "Questions and answers" },
  { href: "/journal", label: "Journal" },
  { href: "/documents", label: "Documents" },
] as const;

export const footerNav = [
  {
    title: "Homes",
    links: [
      { href: "/apartments", label: "All homes for sale" },
      { href: "/prices", label: "Price list" },
      { href: "/floor-plans/studios", label: "Studios" },
      { href: "/floor-plans/one-bedroom", label: "1-bedroom flats" },
      { href: "/floor-plans/two-bedroom", label: "2-bedroom flats" },
      { href: "/floor-plans/three-bedroom", label: "3-bedroom flats" },
    ],
  },
  {
    title: "Buying",
    links: [
      { href: "/purchase", label: "Ways to pay" },
      { href: "/purchase/mortgage", label: "Mortgage" },
      { href: "/purchase/installment", label: "Instalment plan" },
      { href: "/purchase/trade-in", label: "Trade-in" },
      { href: "/purchase/remote-purchase", label: "Buying remotely" },
      { href: "/purchase/full-payment", label: "Paying in full" },
    ],
  },
  {
    title: "Neighbourhood",
    links: [
      { href: "/genplan", label: "Site plan" },
      { href: "/location", label: "Location" },
      { href: "/progress", label: "Building progress" },
      { href: "/about", label: "About the developer" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "Questions and answers" },
      { href: "/contacts", label: "Contacts" },
      { href: "/documents", label: "Documents" },
      { href: "/favorites", label: "Saved homes" },
      { href: "/compare", label: "Compare homes" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
] as const;

export const fullAddress = `${site.location.streetAddress}, ${site.location.district}, ${site.location.city} ${site.location.postalCode}, ${site.location.countryName}`;

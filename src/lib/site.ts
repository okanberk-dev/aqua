/**
 * Site-wide content. Edit brand name, location, contacts and offices here –
 * every page, the structured data (JSON-LD) and llms.txt read from this file.
 *
 * NOTE: the project, the town and all contacts below are FICTIONAL placeholders.
 * Replace them with real data before going live. `geo` stays null until real
 * coordinates are known – nothing is published for the map position until then.
 */
export const site = {
  brand: "AQUA",
  name: "AQUA Residence",
  logo: ["AQUA", "RESIDENCE"] as const,
  year: 2026,
  /** shown as "Last updated" on content pages and used in the sitemap */
  updatedAt: "2026-12-10",
  tagline: "Lakeside homes with city comfort, a short walk from Blue Lake",
  description:
    "AQUA Residence is a new lakeside neighbourhood of six houses and car-free courtyards by Blue Lake in Larkmere: studios to 3-bedroom flats, keys from Q4 2026.",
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
  salesStart: { deadline: "Q4 2027" },
  // 020 7946 0xxx is reserved by Ofcom for fiction – replace with the real number
  phone: { display: "+44 20 7946 0321", href: "tel:+442079460321" },
  email: "HELLO@AQUA.EXAMPLE",
  hours: { label: "Daily 10:00–20:00", schema: "Mo-Su 10:00-20:00" },
  offices: [
    {
      id: "pavilion",
      city: "AQUA RESIDENCE",
      lines: ["SALES PAVILION", "1 LAKESHORE DRIVE"],
      street: "1 Lakeshore Drive",
      note: "On site, next to House 1. Show flats are open for viewing.",
    },
    {
      id: "city",
      city: "CITY OFFICE",
      lines: ["4 CENTRAL AVENUE", "OFFICE 507"],
      street: "4 Central Avenue, Office 507",
      note: "Five minutes from the central station. Contracts and mortgage advice.",
    },
    {
      id: "showroom",
      city: "SHOWROOM",
      lines: ["1 PARK LANE", "FLOOR 2"],
      street: "1 Park Lane, Floor 2",
      note: "Finishing samples, materials and a 1:200 model of the neighbourhood.",
    },
  ],
  social: [] as { name: string; href: string }[],
  disclaimer:
    "Dear site visitors! Please note that all information presented on this website is for informational purposes only and does not constitute an offer or a public offer.",
} as const;

export const nav = [
  { href: "/apartments", label: "Apartments" },
  { href: "/floor-plans", label: "Floor plans" },
  { href: "/genplan", label: "General plan" },
  { href: "/location", label: "Location" },
  { href: "/purchase", label: "Ways to purchase" },
  { href: "/progress", label: "Construction progress" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/faq", label: "Questions & answers" },
  { href: "/contacts", label: "Contacts" },
] as const;

export const footerNav = [
  {
    title: "Homes",
    links: [
      { href: "/apartments", label: "All apartments" },
      { href: "/floor-plans/studios", label: "Studios" },
      { href: "/floor-plans/one-bedroom", label: "1-bedroom flats" },
      { href: "/floor-plans/two-bedroom", label: "2-bedroom flats" },
      { href: "/floor-plans/three-bedroom", label: "3-bedroom flats" },
      { href: "/genplan", label: "General plan" },
    ],
  },
  {
    title: "Buying",
    links: [
      { href: "/purchase", label: "Ways to purchase" },
      { href: "/purchase/mortgage", label: "Mortgage" },
      { href: "/purchase/installment", label: "Installment plan" },
      { href: "/purchase/trade-in", label: "Trade-in" },
      { href: "/purchase/remote-purchase", label: "Remote purchase" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/about", label: "About AQUA" },
      { href: "/location", label: "Location" },
      { href: "/progress", label: "Construction progress" },
      { href: "/documents", label: "Documents" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "Questions & answers" },
      { href: "/contacts", label: "Contacts" },
      { href: "/favorites", label: "Favourites" },
      { href: "/compare", label: "Compare" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
] as const;

export const fullAddress = `${site.location.streetAddress}, ${site.location.district}, ${site.location.city} ${site.location.postalCode}, ${site.location.countryName}`;

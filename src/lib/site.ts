/**
 * Site-wide content. Edit brand name, contacts and offices here –
 * every page reads from this file.
 */
export const site = {
  brand: "AQUA",
  logo: ["AQUA", "RESIDENCE"] as const,
  year: 2026,
  tagline: "A place to live with urban-level comfort near parks and eco-trails",
  description:
    "AQUA Residence – a modern residential complex with thoughtful architecture, car-free courtyards and parks within walking distance.",
  salesStart: { deadline: "Q4 2027" },
  phone: { display: "+90 (212) 555 00 00", href: "tel:+902125550000" },
  email: "HELLO@AQUA.EXAMPLE",
  offices: [
    { city: "AQUA RESIDENCE", lines: ["SALES PAVILION", "HOUSE 1, ENTRANCE A"] },
    { city: "CITY OFFICE", lines: ["CENTRAL AVE. 4", "OFFICE 507"] },
    { city: "SHOWROOM", lines: ["PARK LANE 1", "FLOOR 2"] },
  ],
  disclaimer:
    "Dear site visitors! Please note that all information presented on this website is for informational purposes only and does not constitute an offer or a public offer.",
} as const;

export const nav = [
  { href: "/apartments", label: "Apartments" },
  { href: "/#genplan", label: "General plan" },
  { href: "/#floor-plans", label: "Floor plans" },
  { href: "/#infrastructure", label: "Infrastructure" },
  { href: "/purchase", label: "Ways to purchase" },
  { href: "/#progress", label: "Construction progress" },
  { href: "/#contacts", label: "Contacts" },
] as const;

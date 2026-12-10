/**
 * Plain-text summaries for AI assistants and answer engines (https://llmstxt.org).
 * Everything is generated from the same data as the pages, so the numbers always match.
 */
import { APARTMENTS, HOUSES, HOUSE_INFO, ROOM_TYPES, byHouse, byRooms, maxPrice, minPrice, statsOf } from "./apartments";
import { FAQ_GROUPS } from "./content/faq";
import { POSTS } from "./content/journal";
import { HIGHLIGHTS, POIS, TRAVEL, CAT_TITLE } from "./content/location";
import { METHODS } from "./content/purchase";
import { MILESTONES } from "./content/project";
import { area, money } from "./format";
import { fullAddress, site } from "./site";
import { abs } from "./seo";

const facts = () => [
  `Name: ${site.name}`,
  `Developer: ${site.developer.name} (founded ${site.developer.founded})`,
  `Address: ${fullAddress}`,
  `Houses: ${HOUSES.length}, 9 to 14 floors, built in 3 stages`,
  `Apartments on sale: ${APARTMENTS.length}, studios to 3-bedroom flats`,
  `Prices: ${money(minPrice)} – ${money(maxPrice)}`,
  `Completion: Q4 2026 (Houses 1–2), Q2 2027 (Houses 3–4), Q4 2027 (Houses 5–6)`,
  `Transport: ${site.location.cityCentre}`,
  `Sales office: ${site.phone.display}, ${site.email.toLowerCase()}, ${site.hours.label}`,
  `Data last updated: ${site.updatedAt}`,
];

export function llmsIndex() {
  const pages: [string, string, string][] = [
    ["Apartment catalogue", "/apartments", "all apartments on sale with filters by rooms, house, floor, area, price"],
    ["Floor plans", "/floor-plans", "layouts by type with areas and prices"],
    ...ROOM_TYPES.map((t): [string, string, string] => [t.plural, `/floor-plans/${t.slug}`, `${t.plural.toLowerCase()}: sizes, prices, layouts`]),
    ["General plan", "/genplan", "the six houses and the courtyards"],
    ...HOUSES.map((h): [string, string, string] => [`House ${h.id}`, `/houses/${h.id}`, `${h.floors} floors, keys ${h.keys}`]),
    ["Location", "/location", "map, schools, shops, parks, transport times"],
    ["Ways to purchase", "/purchase", "mortgage calculator and payment options"],
    ...METHODS.map((m): [string, string, string] => [m.name, `/purchase/${m.slug}`, m.sub.toLowerCase()]),
    ["Construction progress", "/progress", "quarterly photo reports and milestones"],
    ["About the developer", "/about", `${site.developer.name}: history and principles`],
    ["Questions & answers", "/faq", "answers about prices, completion, mortgage, parking, schools"],
    ["Documents", "/documents", "permits and contract templates"],
    ["Contacts", "/contacts", "sales offices, opening hours, phone"],
    ...POSTS.map((p): [string, string, string] => [p.title, `/journal/${p.slug}`, p.description]),
  ];
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Note: this is a demonstration project; the location, company and contact details are fictional.",
    "",
    "## Key facts",
    "",
    ...facts().map((f) => `- ${f}`),
    "",
    "## Pages",
    "",
    ...pages.map(([t, p, d]) => `- [${t}](${abs(p)}): ${d}`),
    "",
    "## Optional",
    "",
    `- [Full text for AI assistants](${abs("/llms-full.txt")}): every fact, price range, FAQ answer and article in one file`,
    `- [Sitemap](${abs("/sitemap.xml")})`,
    "",
  ].join("\n");
}

export function llmsFull() {
  const out: string[] = [`# ${site.name} – full reference`, "", `> ${site.description}`, "", "## Key facts", "", ...facts().map((f) => `- ${f}`), ""];

  out.push("## Apartment types", "");
  for (const t of ROOM_TYPES) {
    const s = statsOf(byRooms(t.rooms));
    out.push(
      `### ${t.plural}`,
      "",
      `${t.intro} Suits ${t.suits}.`,
      "",
      `- On sale: ${s.count}`,
      `- Area: ${area(s.minArea)} – ${area(s.maxArea)}`,
      `- Price: ${money(s.minPrice)} – ${money(s.maxPrice)} (from ${money(s.minPpm)} per m²)`,
      `- Page: ${abs(`/floor-plans/${t.slug}`)}`,
      "",
    );
  }

  out.push("## Houses", "");
  for (const h of HOUSES) {
    const s = statsOf(byHouse(h.id));
    const info = HOUSE_INFO[h.id];
    out.push(
      `- House ${h.id}: stage ${info.stage}, ${h.floors} floors, keys ${h.keys}, ${s.count} apartments on sale from ${money(s.minPrice)}; facade: ${info.facade}; ground floor: ${info.ground}. ${abs(`/houses/${h.id}`)}`,
    );
  }
  out.push("");

  out.push("## Location", "", `Address: ${fullAddress}.`, "", ...HIGHLIGHTS.map((h) => `- ${h.value} – ${h.label}`), "", "### Travel times", "");
  out.push(...TRAVEL.map((t) => `- ${t.mode}: ${t.time}. ${t.text}`), "", "### Nearby places (walking time)", "");
  out.push(...POIS.slice().sort((a, b) => a.min - b.min).map((p) => `- ${p.name} (${CAT_TITLE[p.cat].toLowerCase()}): ${p.min} min. ${p.note}`), "");

  out.push("## Ways to purchase", "");
  for (const m of METHODS) {
    out.push(`### ${m.name} – ${m.accent}`, "", m.summary, "", ...m.facts.map(([k, v]) => `- ${k}: ${v}`), "");
  }

  out.push("## Construction milestones", "", ...MILESTONES.map((m) => `- ${m.date}: ${m.title}${m.done ? " (done)" : ""} – ${m.text}`), "");

  out.push("## Questions and answers", "");
  for (const g of FAQ_GROUPS) {
    out.push(`### ${g.title}`, "");
    for (const x of g.items) out.push(`**${x.q}**`, "", x.a, "");
  }

  out.push("## Journal", "");
  for (const p of POSTS) {
    out.push(`### ${p.title} (${p.date})`, "", p.lead, "");
    for (const b of p.body) {
      if (b.type === "h2") out.push(`#### ${b.text}`, "");
      else if (b.type === "list") out.push(...b.items.map((i) => `- ${i}`), "");
      else out.push(b.text, "");
    }
  }

  out.push("## Contacts", "", `Phone: ${site.phone.display}. E-mail: ${site.email.toLowerCase()}. Opening hours: ${site.hours.label}.`, "");
  out.push(...site.offices.map((o) => `- ${o.city}: ${o.street}. ${o.note}`), "", `Disclaimer: ${site.disclaimer}`, "");
  return out.join("\n");
}

/**
 * Plain-text summaries for AI assistants and answer engines (https://llmstxt.org).
 * Everything is generated from the same data as the pages, so the numbers always match.
 */
import { APARTMENTS, FINISH, HOUSES, HOUSE_INFO, HOUSE_PROGRESS, ROOM_TYPES, byHouse, byRooms, maxPrice, minPrice, mortgageFrom, pricePerM2, statsOf } from "./apartments";
import { FAQ_GROUPS } from "./content/faq";
import { POSTS, type Block } from "./content/journal";
import { CATS, POIS, TRAVEL } from "./content/location";
import { DOCUMENTS, MILESTONES, REPORTS } from "./content/project";
import { METHODS } from "./content/purchase";
import { area, money } from "./format";
import { abs } from "./seo";
import { fullAddress, site } from "./site";

const NOTE = "This is a demonstration project: the place, the companies and the contact details are fictional.";

const facts = () => [
  `Name: ${site.name}`,
  `What it is: a new neighbourhood of ${HOUSES.length} houses with 9 to 14 floors around a car-free courtyard`,
  `Developer: ${site.developer.name}, founded in ${site.developer.founded}`,
  `Address: ${fullAddress}`,
  `Homes for sale: ${APARTMENTS.length}, from studios to 3-bedroom flats`,
  `Prices: ${money(minPrice)} to ${money(maxPrice)}, the same for every way to pay`,
  "Keys: Q4 2026 (Houses 1 and 2), Q2 2027 (Houses 3 and 4), Q4 2027 (Houses 5 and 6)",
  `Mortgage: from 3% a year with a 15% deposit over 30 years; from ${money(mortgageFrom(minPrice))} a month for the lowest-priced home`,
  "On foot: Blue Lake 9 minutes, supermarket and bus 2 minutes, kindergarten 3 minutes, train station 15 minutes",
  `Into the city centre: ${TRAVEL.map((t) => `${t.mode.toLowerCase()} ${t.min} minutes`).join(", ")}`,
  `Sales office: ${site.phone.display}, ${site.email}, ${site.hours.label.toLowerCase()}`,
  `Data updated: ${site.updatedAt}`,
];

type Link = [title: string, path: string, about: string];
const section = (title: string, links: Link[]) => [`## ${title}`, "", ...links.map(([t, p, d]) => `- [${t}](${abs(p)}): ${d}`), ""];
const table = (head: string[], rows: (string | number)[][]) => [`| ${head.join(" | ")} |`, `|${head.map(() => " --- |").join("")}`, ...rows.map((r) => `| ${r.join(" | ")} |`), ""];

const typeRows = () =>
  ROOM_TYPES.map((t) => {
    const s = statsOf(byRooms(t.rooms));
    return [t.plural, s.count, `${area(s.minArea)} to ${area(s.maxArea)}`, money(s.minPrice), money(s.maxPrice), money(s.minPpm)];
  });
const TYPE_HEAD = ["Type", "For sale", "Area", "From", "To", "Lowest per m²"];

export function llmsIndex() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    NOTE,
    "",
    "## Key facts",
    "",
    ...facts().map((f) => `- ${f}`),
    "",
    "## Prices by type",
    "",
    ...table(TYPE_HEAD, typeRows()),
    ...section("Homes", [
      ["All homes for sale", "/apartments", "list with floor plans and filters for size, price, floor, house and keys"],
      ["Price list", "/prices", `all ${APARTMENTS.length} homes in one table`],
      ["Price list as CSV", "/prices.csv", "the same table as a file"],
      ["Floor plans", "/floor-plans", "nine plans drawn at one scale"],
      ...ROOM_TYPES.map((t): Link => [t.plural, `/floor-plans/${t.slug}`, `plans with room sizes, and every ${t.name.toLowerCase()} for sale`]),
    ]),
    ...section("Houses", [
      ["Site plan", "/genplan", "the six houses, the courtyard and the three building stages"],
      ...HOUSES.map((h): Link => [`House ${h.id}`, `/houses/${h.id}`, `${h.floors} floors, ${HOUSE_INFO[h.id].facade}, keys ${h.keys}`]),
      ["Building progress", "/progress", "progress of each house, quarterly reports and dates"],
    ]),
    ...section("Buying", [
      ["Ways to pay", "/purchase", "four ways side by side and a mortgage calculator"],
      ...METHODS.map((m): Link => [m.name, `/purchase/${m.slug}`, `${m.accent}; steps, terms and answers`]),
      ["Documents", "/documents", "permits, sample contract, escrow and warranty terms"],
    ]),
    ...section("Living here", [
      ["Location", "/location", "map, walking times, schools, shops, parks and travel times"],
      ["Questions and answers", "/faq", "prices, keys, mortgages, escrow, parking, schools and pets"],
      ...POSTS.map((p): Link => [p.title, `/journal/${p.slug}`, p.description]),
    ]),
    ...section("Company", [
      ["About the developer", "/about", `${site.developer.name}: principles and history`],
      ["Contacts", "/contacts", "phone, offices and opening hours"],
    ]),
    ...section("Optional", [
      ["Everything in one file", "/llms-full.txt", "all homes, houses, terms, answers and guides as text"],
      ["Sitemap", "/sitemap.xml", "every page with the date of its last change"],
      ["Journal feed", "/feed.xml", "RSS"],
    ]),
  ].join("\n");
}

const blockText = (b: Block): string[] => {
  switch (b.type) {
    case "h2":
      return [`#### ${b.text}`, ""];
    case "list":
      return [...b.items.map((x) => `- ${x}`), ""];
    case "steps":
      return [...b.items.map((x, i) => `${i + 1}. ${x}`), ""];
    case "table":
      return table(b.head, b.rows);
    default:
      return [b.text, ""];
  }
};

export function llmsFull() {
  const out: string[] = [`# ${site.name}: everything in one file`, "", `> ${site.description}`, "", NOTE, "", "## Key facts", "", ...facts().map((f) => `- ${f}`), ""];

  out.push("## Types of homes", "", ...table(TYPE_HEAD, typeRows()));
  for (const t of ROOM_TYPES) out.push(`### ${t.plural}`, "", `${t.intro} For ${t.suits}. ${abs(`/floor-plans/${t.slug}`)}`, "");

  out.push("## All homes for sale", "", `Each home has a page at ${abs("/apartments/")} followed by its number.`, "");
  out.push(
    ...table(
      ["Home", "Type", "Area, m²", "House", "Floor", "Finish", "Keys", "Price", "Per m²"],
      [...APARTMENTS]
        .sort((a, b) => a.rooms - b.rooms || a.price - b.price)
        .map((a) => [a.id, ROOM_TYPES.find((t) => t.rooms === a.rooms)!.name, a.area, a.house, `${a.floor} of ${a.floors}`, FINISH[a.finish].name, a.keys, money(a.price), money(pricePerM2(a))]),
    ),
  );

  out.push("## Houses", "");
  out.push(
    ...table(
      ["House", "Stage", "Floors", "Facade", "Ground floor", "Looks onto", "Built", "Keys", "For sale", "From"],
      HOUSES.map((h) => {
        const s = statsOf(byHouse(h.id));
        const i = HOUSE_INFO[h.id];
        return [h.id, i.stage, h.floors, i.facade, i.ground, i.view, `${HOUSE_PROGRESS[h.id]}%`, h.keys, s.count, money(s.minPrice)];
      }),
    ),
  );

  out.push("## Location", "", `Address: ${fullAddress}.`, "", "### Into the city centre", "", ...table(["By", "Minutes", "Good to know"], TRAVEL.map((t) => [t.mode, t.min, t.text])));
  out.push("### On foot", "", ...table(["Place", "Kind", "Minutes", "Good to know"], [...POIS].sort((a, b) => a.min - b.min).map((p) => [p.name, CATS[p.cat], p.min, p.note])));

  out.push("## Ways to buy", "");
  for (const m of METHODS) {
    out.push(`### ${m.name}`, "", m.summary, "", ...m.facts.map(([k, v]) => `- ${k}: ${v}`), "", ...m.steps.map((s, i) => `${i + 1}. ${s.title}. ${s.text}`), "", ...m.conditions.map((c) => `- ${c}`), "");
    for (const x of m.faq) out.push(`**${x.q}** ${x.a}`, "");
  }

  out.push("## Building progress", "", ...table(["Date", "Milestone", "State", "Detail"], MILESTONES.map((m) => [m.date, m.title, m.done ? "done" : "planned", m.text])));
  for (const r of REPORTS) out.push(`### ${r.quarter}: ${r.title} (${r.date})`, "", r.text, "");

  out.push("## Documents", "");
  for (const g of DOCUMENTS) out.push(...g.items.map((d) => `- ${d.name}: ${d.text}`));
  out.push("");

  out.push("## Questions and answers", "");
  for (const g of FAQ_GROUPS) {
    out.push(`### ${g.title}`, "");
    for (const x of g.items) out.push(`**${x.q}**`, "", x.a, "");
  }

  out.push("## Guides", "");
  for (const p of POSTS) {
    out.push(`### ${p.title}`, "", `Published ${p.date}${p.updated ? `, updated ${p.updated}` : ""}. ${abs(`/journal/${p.slug}`)}`, "", p.lead, "", ...p.body.flatMap(blockText));
    for (const x of p.faq ?? []) out.push(`**${x.q}** ${x.a}`, "");
  }

  out.push("## Contacts", "", `Phone ${site.phone.display}, e-mail ${site.email}, ${site.hours.label.toLowerCase()}.`, "", ...site.offices.map((o) => `- ${o.name}: ${o.street}, ${site.location.city}. ${o.note}`), "", site.disclaimer, "");
  return out.join("\n");
}

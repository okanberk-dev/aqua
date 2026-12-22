/**
 * schema.org nodes (JSON-LD). Every thing has one stable @id, so search engines and AI assistants
 * can connect the pages: developer → neighbourhood → house → home → offer.
 *
 * A page calls pageGraph() once and passes its own nodes as `extra`. The developer, the website
 * and a short description of the neighbourhood are on every page through the layout.
 */
import hero from "@/assets/photos/hero.jpg";
import {
  APARTMENTS,
  HOUSES,
  HOUSE_INFO,
  LAYOUTS,
  byHouse,
  getHouse,
  maxPrice,
  minPrice,
  nameOf,
  pricePerM2,
  roomTypeOf,
  statsOf,
  titleOf,
  typeOf,
  type Apartment,
  type House,
  type Layout,
} from "./apartments";
import type { Post } from "./content/journal";
import type { QA } from "./content/purchase";
import { PLANS, bathroomsOf } from "./plans";
import { abs, socialPath } from "./seo";
import { site } from "./site";
import { SOCIAL_SIZE } from "./social";

type Node = Record<string, unknown>;
const ref = (id: string) => ({ "@id": id });
const typeSlug = (rooms: number) => roomTypeOf(rooms).slug;

export const ID = {
  org: abs("/#organization"),
  site: abs("/#website"),
  residence: abs("/#residence"),
  page: (path: string) => abs(`${path}#webpage`),
  house: (id: string) => abs(`/houses/${id}#house`),
  home: (id: number) => abs(`/apartments/${id}#home`),
  plan: (l: Pick<Layout, "key" | "rooms">) => abs(`/floor-plans/${typeSlug(l.rooms)}#${l.key}`),
};

const phone = site.phone.href.replace("tel:", "");
const priceRange = `£${minPrice.toLocaleString("en-GB")} to £${maxPrice.toLocaleString("en-GB")}`;

const postalAddress = (street: string = site.location.streetAddress) => ({
  "@type": "PostalAddress",
  streetAddress: street,
  addressLocality: site.location.city,
  addressRegion: site.location.region,
  postalCode: site.location.postalCode,
  addressCountry: site.location.country,
});
const geo = () =>
  site.location.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.location.geo.lat, longitude: site.location.geo.lng } } : {};
const openingHours = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: site.hours.opens,
  closes: site.hours.closes,
};
const property = (name: string, value: string | number, unitText?: string) => ({ "@type": "PropertyValue", name, value, ...(unitText ? { unitText } : {}) });
const feature = (name: string) => ({ "@type": "LocationFeatureSpecification", name, value: true });
const units = (value: number) => ({ "@type": "QuantitativeValue", value });
const squareMetres = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MTK", unitText: "m²" });

/* ---------- on every page ---------- */

export const organization = (): Node => ({
  "@type": "Organization",
  "@id": ID.org,
  name: site.developer.name,
  alternateName: site.brand,
  url: abs("/about"),
  logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
  foundingDate: String(site.developer.founded),
  email: site.email,
  telephone: phone,
  address: postalAddress(),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: phone, email: site.email, availableLanguage: "English", hoursAvailable: openingHours },
  ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
});

export const website = (): Node => ({
  "@type": "WebSite",
  "@id": ID.site,
  url: abs("/"),
  name: site.name,
  alternateName: site.brand,
  description: site.description,
  inLanguage: "en-GB",
  publisher: ref(ID.org),
  about: { "@type": "ApartmentComplex", "@id": ID.residence, name: site.name, url: abs("/"), address: postalAddress(), telephone: phone },
});

/* ---------- pages ---------- */

export type PageType = "WebPage" | "CollectionPage" | "ItemPage" | "AboutPage" | "ContactPage" | "FAQPage" | "RealEstateListing";

/** The page itself, its breadcrumbs and whatever it is about. */
export function pageGraph({
  path,
  type = "WebPage",
  name,
  description,
  card,
  crumbs,
  modified = site.updatedAt,
  main,
  props,
  extra = [],
}: {
  path: string;
  type?: PageType;
  name: string;
  description: string;
  card: string;
  crumbs?: { href?: string; label: string }[];
  modified?: string;
  /** @id of the thing the page is mainly about */
  main?: string;
  props?: Node;
  extra?: Node[];
}): Node[] {
  const url = abs(path);
  return [
    {
      "@type": type,
      "@id": ID.page(path),
      url,
      name,
      description,
      inLanguage: "en-GB",
      isPartOf: ref(ID.site),
      about: ref(ID.residence),
      publisher: ref(ID.org),
      dateModified: modified,
      primaryImageOfPage: { "@type": "ImageObject", url: abs(socialPath(card)), ...SOCIAL_SIZE },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-answer]"] },
      ...(crumbs ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
      ...(main ? { mainEntity: ref(main) } : {}),
      ...props,
    },
    ...(crumbs
      ? [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.href ? abs(c.href) : url })),
          },
        ]
      : []),
    ...extra,
  ];
}

/** the price range of a list of homes, for the `offers` of a page */
export const offersOf = (list: Apartment[]): Node => {
  const s = statsOf(list);
  return {
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: s.minPrice,
      highPrice: s.maxPrice,
      offerCount: s.count,
      availability: "https://schema.org/InStock",
      seller: ref(ID.org),
    },
  };
};

export const itemList = (path: string, name: string, items: { url: string; name: string }[]): Node => ({
  "@type": "ItemList",
  "@id": abs(`${path}#list`),
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: abs(it.url), name: it.name })),
});
export const homeItems = (list: Apartment[]) => list.map((a) => ({ url: `/apartments/${a.id}`, name: `${nameOf(a)}, ${titleOf(a)}` }));

export const faqNodes = (items: QA[]) => items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } }));
export const faqPage = (items: QA[], path: string): Node => ({ "@type": "FAQPage", "@id": abs(`${path}#faq`), isPartOf: ref(ID.page(path)), mainEntity: faqNodes(items) });

/* ---------- the neighbourhood, houses, plans and homes ---------- */

/** a house or a plan that has a page of its own: enough to know what it is without opening that page */
const houseRef = (h: House) => ({ "@type": "ApartmentComplex", "@id": ID.house(h.id), name: `${site.name}, House ${h.id}`, url: abs(`/houses/${h.id}`) });
const planRef = (l: Layout) => ({ "@type": "FloorPlan", "@id": ID.plan(l), name: `${roomTypeOf(l.rooms).name}, plan ${l.key}`, layoutImage: abs(`/plans/${l.key}.svg`) });

export const residence = (): Node => ({
  "@type": "ApartmentComplex",
  "@id": ID.residence,
  name: site.name,
  description: site.description,
  url: abs("/"),
  image: abs(hero.src),
  telephone: phone,
  address: postalAddress(),
  ...geo(),
  hasMap: abs("/location"),
  tourBookingPage: abs("/contacts"),
  numberOfAvailableAccommodationUnits: units(APARTMENTS.length),
  petsAllowed: true,
  amenityFeature: ["Car-free courtyard", "Underground parking", "Kindergarten on site", "Shops on the ground floors", "Bicycle and pram storage", "Playgrounds", "Step-free access"].map(feature),
  containsPlace: HOUSES.map(houseRef),
  accommodationFloorPlan: LAYOUTS.map(planRef),
  additionalProperty: [property("Houses", HOUSES.length), property("Lowest price", minPrice, "GBP"), property("Highest price", maxPrice, "GBP"), property("First keys", HOUSES[0].keys), property("Last keys", HOUSES[HOUSES.length - 1].keys)],
});

export const houseNode = (h: House): Node => ({
  ...houseRef(h),
  image: abs(socialPath(`house-${h.id}`)),
  address: postalAddress(),
  containedInPlace: ref(ID.residence),
  numberOfAvailableAccommodationUnits: units(byHouse(h.id).length),
  additionalProperty: [property("Floors", h.floors), property("Keys", h.keys), property("Building stage", HOUSE_INFO[h.id].stage), property("Facade", HOUSE_INFO[h.id].facade), property("Ground floor", HOUSE_INFO[h.id].ground)],
});

const roomFacts = (l: Pick<Layout, "key" | "rooms">) => {
  const b = bathroomsOf(PLANS[l.key]);
  return {
    numberOfRooms: Math.max(1, l.rooms),
    numberOfBedrooms: roomTypeOf(l.rooms).bedrooms,
    numberOfBathroomsTotal: b.full + b.toilets,
    numberOfFullBathrooms: b.full,
    ...(b.toilets ? { numberOfPartialBathrooms: b.toilets } : {}),
  };
};

export const planNode = (l: Layout): Node => {
  const homes = APARTMENTS.filter((a) => a.layout.key === l.key);
  const s = statsOf(homes);
  return {
    ...planRef(l),
    floorSize: { "@type": "QuantitativeValue", minValue: s.minArea, maxValue: s.maxArea, unitCode: "MTK", unitText: "m²" },
    numberOfAvailableAccommodationUnits: units(homes.length),
    ...roomFacts(l),
  };
};

export const homeNode = (a: Apartment): Node => ({
  "@type": "Apartment",
  "@id": ID.home(a.id),
  name: `${nameOf(a)}, ${titleOf(a)}`,
  url: abs(`/apartments/${a.id}`),
  image: abs(`/plans/${a.layout.key}.svg`),
  accommodationCategory: typeOf(a),
  accommodationFloorPlan: planRef(a.layout),
  floorSize: squareMetres(a.area),
  floorLevel: String(a.floor),
  ...roomFacts(a.layout),
  petsAllowed: true,
  address: postalAddress(),
  tourBookingPage: abs("/contacts"),
  containedInPlace: houseRef(getHouse(a.house)!),
  amenityFeature: a.features.map(feature),
  additionalProperty: [property("Ceiling height", a.ceiling, "m"), property("Keys", a.keys)],
});

export const offerOf = (a: Apartment): Node => ({
  "@type": "Offer",
  price: a.price,
  priceCurrency: "GBP",
  availability: "https://schema.org/InStock",
  itemCondition: "https://schema.org/NewCondition",
  url: abs(`/apartments/${a.id}`),
  seller: ref(ID.org),
  priceSpecification: { "@type": "UnitPriceSpecification", price: pricePerM2(a), priceCurrency: "GBP", unitCode: "MTK", unitText: "per m²" },
});

/** the downloadable price list */
export const priceDataset = (): Node => ({
  "@type": "Dataset",
  "@id": abs("/prices#dataset"),
  name: `${site.name} price list`,
  description: `All ${APARTMENTS.length} homes for sale in ${site.name}, ${site.location.city}, with type, area, floor, house, finish, date of the keys and price. Prices run from ${priceRange}.`,
  url: abs("/prices"),
  creator: ref(ID.org),
  dateModified: site.updatedAt,
  isAccessibleForFree: true,
  inLanguage: "en-GB",
  variableMeasured: ["Price, GBP", "Price per m², GBP", "Area, m²", "Floor", "Bedrooms", "Keys"],
  distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: abs("/prices.csv") },
});

/* ---------- texts and offices ---------- */

export const howTo = (name: string, steps: { title: string; text: string }[], path: string): Node => ({
  "@type": "HowTo",
  "@id": abs(`${path}#steps`),
  name,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
});

export const article = (p: Post, words: number): Node => ({
  "@type": "BlogPosting",
  "@id": abs(`/journal/${p.slug}#article`),
  headline: p.title,
  description: p.description,
  image: abs(socialPath(`journal-${p.slug}`)),
  datePublished: p.date,
  dateModified: p.updated ?? p.date,
  inLanguage: "en-GB",
  wordCount: words,
  articleSection: p.tag,
  author: { "@type": "Organization", "@id": ID.org, name: site.developer.name, url: abs("/about") },
  publisher: ref(ID.org),
  mainEntityOfPage: ref(ID.page(`/journal/${p.slug}`)),
  about: ref(ID.residence),
});

export const salesOffice = (o: (typeof site.offices)[number]): Node => ({
  "@type": "RealEstateAgent",
  "@id": abs(`/contacts#${o.id}`),
  name: `${site.name}, ${o.name.toLowerCase()}`,
  description: o.note,
  url: abs("/contacts"),
  image: abs(hero.src),
  telephone: phone,
  email: site.email,
  address: postalAddress(o.street),
  openingHoursSpecification: openingHours,
  priceRange,
  parentOrganization: ref(ID.org),
  ...(o.id === "pavilion" ? geo() : {}),
});

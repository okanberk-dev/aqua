/**
 * schema.org builders (JSON-LD). They describe the project as entities with stable @ids,
 * so search engines and AI assistants can connect the pages: developer → residence →
 * houses → apartments → offers.
 */
import hero from "@/assets/photos/hero.jpg";
import { APARTMENTS, HOUSES, headingOf, maxPrice, minPrice, pricePerM2, roomTypeOf, type Apartment, type House } from "./apartments";
import type { QA } from "./content/purchase";
import type { Post } from "./content/journal";
import { site } from "./site";
import { abs } from "./seo";

export const ID = {
  org: abs("/#organization"),
  site: abs("/#website"),
  residence: abs("/#residence"),
  house: (id: string) => abs(`/houses/${id}#house`),
  apartment: (id: number) => abs(`/apartments/${id}#apartment`),
};

export const postalAddress = (street: string = site.location.streetAddress) => ({
  "@type": "PostalAddress",
  streetAddress: street,
  addressLocality: site.location.city,
  addressRegion: site.location.region,
  postalCode: site.location.postalCode,
  addressCountry: site.location.country,
});

const geo = () =>
  site.location.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.location.geo.lat, longitude: site.location.geo.lng } } : {};

export const organization = () => ({
  "@type": "Organization",
  "@id": ID.org,
  name: site.developer.name,
  alternateName: site.brand,
  url: abs("/about"),
  logo: abs("/icon.svg"),
  foundingDate: String(site.developer.founded),
  email: site.email.toLowerCase(),
  telephone: site.phone.href.replace("tel:", ""),
  address: postalAddress(),
  ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
});

export const website = () => ({
  "@type": "WebSite",
  "@id": ID.site,
  url: abs("/"),
  name: site.name,
  description: site.description,
  inLanguage: "en-GB",
  publisher: { "@id": ID.org },
});

const amenities = [
  "Car-free courtyards",
  "Underground parking",
  "Kindergarten on site",
  "Concierge",
  "Bicycle storage",
  "Playgrounds",
  "Step-free access",
];

export const residence = () => ({
  "@type": "ApartmentComplex",
  "@id": ID.residence,
  name: site.name,
  description: site.description,
  url: abs("/"),
  image: abs(hero.src),
  address: postalAddress(),
  ...geo(),
  numberOfAccommodationUnits: APARTMENTS.length,
  petsAllowed: true,
  amenityFeature: amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  containsPlace: HOUSES.map((h) => ({ "@id": ID.house(h.id) })),
  additionalProperty: [
    { "@type": "PropertyValue", name: "Price from", value: minPrice, unitText: "GBP" },
    { "@type": "PropertyValue", name: "Price up to", value: maxPrice, unitText: "GBP" },
    { "@type": "PropertyValue", name: "Completion", value: "Q4 2026 – Q4 2027" },
  ],
  publicAccess: true,
});

export const houseNode = (h: House, count: number) => ({
  "@type": "Residence",
  "@id": ID.house(h.id),
  name: `${site.name}, House ${h.id}`,
  url: abs(`/houses/${h.id}`),
  address: postalAddress(),
  containedInPlace: { "@id": ID.residence },
  numberOfAccommodationUnits: count,
  additionalProperty: [
    { "@type": "PropertyValue", name: "Floors", value: h.floors },
    { "@type": "PropertyValue", name: "Completion", value: h.keys },
  ],
});

export const apartmentNode = (a: Apartment) => {
  const t = roomTypeOf(a.rooms);
  return {
    "@type": "Apartment",
    "@id": ID.apartment(a.id),
    name: `${t.name} № ${a.id}, ${a.area} m²`,
    url: abs(`/apartments/${a.id}`),
    image: abs(a.layout.image.src),
    numberOfRooms: Math.max(1, a.rooms),
    numberOfBedrooms: t.bedrooms,
    numberOfBathroomsTotal: a.rooms >= 3 ? 2 : 1,
    floorSize: { "@type": "QuantitativeValue", value: a.area, unitCode: "MTK", unitText: "m²" },
    floorLevel: String(a.floor),
    petsAllowed: true,
    containedInPlace: { "@id": ID.house(a.house) },
    amenityFeature: a.advantages.map((x) => ({ "@type": "LocationFeatureSpecification", name: x.toLowerCase(), value: true })),
  };
};

export const offerOf = (a: Apartment) => ({
  "@type": "Offer",
  price: a.price,
  priceCurrency: "GBP",
  availability: "https://schema.org/InStock",
  url: abs(`/apartments/${a.id}`),
  seller: { "@id": ID.org },
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: pricePerM2(a),
    priceCurrency: "GBP",
    unitCode: "MTK",
    unitText: "per m²",
  },
});

export const listing = (a: Apartment, description: string) => ({
  "@type": "RealEstateListing",
  "@id": abs(`/apartments/${a.id}#listing`),
  url: abs(`/apartments/${a.id}`),
  name: headingOf(a),
  description,
  datePosted: site.updatedAt,
  inLanguage: "en-GB",
  isPartOf: { "@id": ID.site },
  about: { "@id": ID.apartment(a.id) },
  offers: offerOf(a),
});

export const itemList = (name: string, items: { url: string; name: string }[]) => ({
  "@type": "ItemList",
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: abs(it.url), name: it.name })),
});

export const breadcrumbList = (items: { href?: string; label: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: i === 0 && it.href === "/" ? "Home" : it.label,
    ...(it.href ? { item: abs(it.href.split("?")[0]) } : {}),
  })),
});

export const faqPage = (items: QA[], path: string) => ({
  "@type": "FAQPage",
  "@id": abs(`${path}#faq`),
  mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
});

export const article = (p: Post, words: number) => ({
  "@type": "BlogPosting",
  "@id": abs(`/journal/${p.slug}#article`),
  headline: p.title,
  description: p.description,
  image: abs(p.image.src),
  datePublished: p.date,
  dateModified: site.updatedAt,
  inLanguage: "en-GB",
  wordCount: words,
  articleSection: p.tag,
  author: { "@id": ID.org },
  publisher: { "@id": ID.org },
  mainEntityOfPage: abs(`/journal/${p.slug}`),
  about: { "@id": ID.residence },
});

export const howTo = (name: string, steps: { title: string; text: string }[], path: string) => ({
  "@type": "HowTo",
  "@id": abs(`${path}#howto`),
  name,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
});

export const salesOffice = (o: (typeof site.offices)[number]) => ({
  "@type": "RealEstateAgent",
  "@id": abs(`/contacts#${o.id}`),
  name: `${site.name} – ${o.city.charAt(0)}${o.city.slice(1).toLowerCase()}`,
  description: o.note,
  address: postalAddress(o.street),
  telephone: site.phone.href.replace("tel:", ""),
  email: site.email.toLowerCase(),
  openingHours: site.hours.schema,
  parentOrganization: { "@id": ID.org },
  image: abs(hero.src),
  ...(o.id === "pavilion" ? geo() : {}),
});

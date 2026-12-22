import type { StaticImageData } from "next/image";
import construction from "@/assets/photos/construction.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import hero from "@/assets/photos/hero.jpg";
import streets from "@/assets/photos/streets.jpg";
import { site } from "@/lib/site";

/* ---------- building progress ---------- */

export type Report = {
  quarter: string;
  date: string; // ISO, publication date of the report
  title: string;
  text: string;
  photos: { src: StaticImageData; alt: string; caption: string; pos?: string }[];
};

/** newest first */
export const REPORTS: Report[] = [
  {
    quarter: "Q4 2026",
    date: "2026-12-01",
    title: "Stage 1 is almost ready",
    text: "Houses 1 and 2 are finished outside, the courtyard is planted and the lifts are being tested. Show flats are open in House 1. In Houses 3 and 4 the frames are complete and the facades are going up.",
    photos: [
      { src: construction, alt: "A planted courtyard with lawns, young trees and curved paths between the houses", caption: "The courtyard, planted and lit" },
      { src: hero, alt: "Four houses at dusk with lights in the windows and people walking past", caption: "How the street looks when all three stages are done (visualisation)", pos: "50% 70%" },
    ],
  },
  {
    quarter: "Q3 2026",
    date: "2026-09-01",
    title: "Facades and the boulevard",
    text: "Facade work on Houses 1 and 2 is complete, windows are in on Houses 3 and 4, and the pedestrian boulevard is paved. Foundations for Houses 5 and 6 are poured.",
    photos: [
      { src: streets, alt: "A paved pedestrian boulevard with young trees, benches and cyclists", caption: "The boulevard (visualisation)", pos: "50% 60%" },
    ],
  },
  {
    quarter: "Q2 2026",
    date: "2026-06-01",
    title: "Frames topped out",
    text: "The concrete frames of Houses 1 and 2 reached their full height. The underground car park for stage 2 is complete.",
    photos: [
      { src: genplanHighlight, alt: "Aerial view of the neighbourhood with the plots of Houses 4 and 5 marked in yellow", caption: "The plots of Houses 4 and 5, seen from above (visualisation)" },
    ],
  },
];

export const MILESTONES = [
  { date: "Q1 2025", title: "Work starts", text: "Planning consent and the building permit are in place, and the site is prepared.", done: true },
  { date: "Q2 2025", title: "Stage 1 foundations", text: "Foundations and the underground car park for Houses 1 and 2.", done: true },
  { date: "Q2 2026", title: "Stage 1 at full height", text: "The frames of Houses 1 and 2 are topped out.", done: true },
  { date: "Q4 2026", title: "Stage 1 keys", text: "First owners collect their keys in Houses 1 and 2.", done: false },
  { date: "Q2 2027", title: "Stage 2 keys", text: "Houses 3 and 4 are handed over and the kindergarten opens.", done: false },
  { date: "Q4 2027", title: "Stage 3 keys", text: "Houses 5 and 6, the lakeside square and the entrance to the eco-trail.", done: false },
];

/* ---------- about ---------- */

export const PRINCIPLES = [
  { title: "The lake comes first", text: "Every plan starts from the water: gaps between the houses so you can see it, paths that lead to the shore, and planted hollows that soak up rain." },
  { title: "Streets are for people", text: "Cars go underground. What is left above is a boulevard, playgrounds and benches, with no fences between neighbours." },
  { title: "Quality you notice late", text: "Thick walls between homes, triple glazing, brick and stone that age well. You notice them in the tenth year, not on the first day." },
  { title: "Errands within ten minutes", text: "A kindergarten, a grocery shop, a café and a clinic are a short walk away, so weekends stay free for the lake." },
];

export const TIMELINE = [
  { year: "2009", text: `${site.developer.name} starts as a small family company restoring houses in the old town.` },
  { year: "2014", text: "The first new-build project: three houses with 240 homes." },
  { year: "2019", text: "The first neighbourhood with car-free courtyards. Every project since has had them." },
  { year: "2025", text: `Work starts on ${site.name} by Blue Lake.` },
  { year: "2027", text: "All six houses are due to be finished." },
];

/* ---------- documents ---------- */

export const DOCUMENTS = [
  {
    group: "Permits",
    text: "Proof that the houses may be built where and how the plans show.",
    items: [
      { name: "Planning consent", text: "What may be built on the site, how tall and for what use." },
      { name: "Building permit, stage 1", text: "Houses 1 and 2." },
      { name: "Building permit, stage 2", text: "Houses 3 and 4 and the kindergarten." },
      { name: "Building permit, stage 3", text: "Houses 5 and 6 and the lakeside square." },
    ],
  },
  {
    group: "The project",
    text: "Who builds, on whose land and to what standard.",
    items: [
      { name: "Project declaration", text: "The developer, the schedule, the number of homes and the materials." },
      { name: "Land title", text: "Ownership of the plot." },
      { name: "Energy performance certificate", text: "Design stage; the final one is issued when a house is finished." },
    ],
  },
  {
    group: "Buying",
    text: "What you sign and what you get.",
    items: [
      { name: "Sample purchase agreement", text: "Read it before you reserve; ask us about any clause." },
      { name: "Escrow account terms", text: "How the bank holds your money until the house is handed over." },
      { name: "Finish specification", text: "Materials for the designer, ready-to-move-in and shell finishes." },
      { name: "Warranty terms", text: "5 years on the building, 3 years on heating, plumbing and electrics." },
    ],
  },
];

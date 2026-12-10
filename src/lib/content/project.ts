import type { StaticImageData } from "next/image";
import construction from "@/assets/photos/construction.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import hero from "@/assets/photos/hero.jpg";
import streets from "@/assets/photos/streets.jpg";
import cityView from "@/assets/photos/city-view.jpg";
import { site } from "@/lib/site";

/* ---------- construction progress ---------- */

export type Report = {
  quarter: string;
  date: string; // ISO, publication date of the report
  title: string;
  text: string;
  photos: { src: StaticImageData; alt: string; pos?: string }[];
};

export const REPORTS: Report[] = [
  {
    quarter: "Q4 2026",
    date: "2026-12-01",
    title: "Stage 1 is almost ready",
    text: "Houses 1 and 2 are finished outside; the courtyard is landscaped and lifts are being commissioned. Show flats are open in House 1. In Houses 3–4 the frames are complete and the facades are going up.",
    photos: [
      { src: construction, alt: "Landscaped courtyard between Houses 1 and 2" },
      { src: genplanHighlight, alt: "Aerial view of the neighbourhood with the first stage highlighted" },
      { src: hero, alt: "Street view of House 1 at dusk", pos: "50% 60%" },
    ],
  },
  {
    quarter: "Q3 2026",
    date: "2026-09-01",
    title: "Facades and the boulevard",
    text: "Facade work on Houses 1–2 is complete, windows are installed in Houses 3–4 and the pedestrian boulevard is paved. Foundations for Houses 5–6 are poured.",
    photos: [
      { src: streets, alt: "The pedestrian boulevard with young trees and benches", pos: "50% 60%" },
      { src: cityView, alt: "View from the upper floors of House 2", pos: "50% 40%" },
    ],
  },
  {
    quarter: "Q2 2026",
    date: "2026-06-01",
    title: "Frames topped out",
    text: "The concrete frames of Houses 1 and 2 reached their full height. Underground parking for stage 2 is complete.",
    photos: [{ src: genplanHighlight, alt: "Aerial view with stage 1 frames topped out" }],
  },
];

export const MILESTONES = [
  { date: "Q1 2025", title: "Groundbreaking", text: "Planning consent and building permit received; site preparation started.", done: true },
  { date: "Q2 2025", title: "Stage 1 foundations", text: "Foundations and underground parking for Houses 1–2.", done: true },
  { date: "Q2 2026", title: "Stage 1 topped out", text: "Frames of Houses 1–2 at full height.", done: true },
  { date: "Q4 2026", title: "Stage 1 keys", text: "Handover of apartments in Houses 1–2.", done: false },
  { date: "Q2 2027", title: "Stage 2 keys", text: "Houses 3–4 and the kindergarten open.", done: false },
  { date: "Q4 2027", title: "Stage 3 keys", text: "Houses 5–6, the lake-side square and the eco-trail entrance.", done: false },
];

/* ---------- about ---------- */

export const PRINCIPLES = [
  { title: "Water first", text: "Every plan starts from the lake: view corridors between the houses, paths that lead to the shore and rainwater gardens in the courtyards." },
  { title: "Streets for people", text: "Cars stay underground. Above ground there are boulevards, playgrounds and benches – and no fences between neighbours." },
  { title: "Quiet quality", text: "Brick and stone facades, thick walls between apartments, triple glazing. Things you notice in ten years, not just on the first day." },
  { title: "Everyday within 10 minutes", text: "Kindergarten, groceries, a café and a clinic within a short walk, so weekends are for the lake, not for errands." },
];

export const TIMELINE = [
  { year: "2009", text: `${site.developer.name} is founded as a small family company restoring houses in the old town.` },
  { year: "2014", text: "First new-build project: 3 houses, 240 homes." },
  { year: "2019", text: "First neighbourhood with car-free courtyards." },
  { year: "2025", text: `Construction of ${site.name} starts by Blue Lake.` },
  { year: "2027", text: "Planned completion of all three stages." },
];

/* ---------- documents ---------- */

export const DOCUMENTS = [
  { group: "Permits", items: ["Planning consent", "Building permit – Stage 1", "Building permit – Stage 2", "Building permit – Stage 3"] },
  { group: "Project", items: ["Project declaration", "Energy performance certificate (design stage)", "Land title"] },
  { group: "Buying", items: ["Sample purchase agreement", "Escrow account terms", "Finishing specification", "Warranty terms"] },
];

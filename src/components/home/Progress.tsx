"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import construction from "@/assets/photos/construction.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import hero from "@/assets/photos/hero.jpg";
import comfort from "@/assets/photos/comfort-and-safety.jpg";
import cityView from "@/assets/photos/city-view.jpg";
import { Reveal } from "@/components/ui/Reveal";
import { Squiggle } from "@/components/ui/Doodles";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";
import { cx } from "@/lib/format";
import { useLead } from "@/components/forms/LeadProvider";

const QUARTERS: Record<string, { src: StaticImageData; alt: string; pos?: string }[]> = {
  "Q4 2026": [
    { src: construction, alt: "Completed courtyard between the houses of the first stage" },
    { src: genplanHighlight, alt: "Aerial view: houses of the first stage highlighted" },
    { src: hero, alt: "Street view of the first stage at dusk", pos: "50% 60%" },
  ],
  "Q2 2026": [
    { src: comfort, alt: "Second stage: boulevard and houses under construction", pos: "50% 70%" },
    { src: cityView, alt: "View from the upper floors", pos: "50% 40%" },
  ],
};
const CAMERAS = [
  { src: genplanHighlight, alt: "Camera 1: general view" },
  { src: construction, alt: "Camera 2: courtyard" },
  { src: hero, alt: "Camera 3: street", pos: "50% 60%" },
];

export function Progress() {
  const [mode, setMode] = useState<"photo" | "live">("photo");
  const [q, setQ] = useState("Q4 2026");
  const [i, setI] = useState(0);
  const open = useLead();
  const slides = mode === "photo" ? QUARTERS[q] : CAMERAS;
  const s = slides[Math.min(i, slides.length - 1)];
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  const tab = (key: "photo" | "live", n: string, meta: string, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === key}
      onClick={() => {
        setMode(key);
        setI(0);
      }}
      className={cx(
        "flex min-h-[120px] flex-1 flex-col justify-between rounded-sm p-4 text-left transition-colors md:min-h-[150px] xl:min-h-[190px] xl:p-5",
        mode === key ? "bg-ink text-white" : "bg-surface-2 text-ink hover:bg-surface",
      )}
    >
      <span className="flex justify-between text-[12px] xl:text-[13px]">
        <span className="opacity-60">{n}</span>
        <span className="uppercase opacity-80">{meta}</span>
      </span>
      <span className="relative w-fit text-[clamp(18px,1.6vw,30px)] uppercase leading-none tracking-[-0.04em]">
        {label}
        {mode === key && <Squiggle className="absolute -bottom-2 -left-1 h-4 w-[115%]" instant duration={900} delay={0} />}
      </span>
    </button>
  );

  return (
    <section id="progress" className="wrap section-y">
      <Reveal as="h2" className="t-h1 mb-8 border-b border-ash-12 pb-8 md:mb-10 md:pb-12">
        Construction progress
      </Reveal>
      <div className="grid-12 gap-y-2">
        <div role="tablist" className="col-span-4 flex gap-2 md:col-span-12 xl:col-span-3 xl:flex-col">
          {tab("photo", "01", "285 photos", "Photo report")}
          {tab("live", "02", "3 cameras", "Broadcast")}
        </div>
        <Reveal className="relative col-span-4 aspect-[4/3] overflow-hidden rounded-sm bg-surface md:col-span-12 md:aspect-[16/7] xl:col-span-9">
          <Image
            key={`${mode}-${q}-${i}`}
            src={s.src}
            alt={s.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 75vw, 100vw"
            className="animate-[fade-in_.7s_var(--ease-soft)] object-cover"
            style={{ objectPosition: s.pos ?? "50% 50%" }}
          />
          <div className="absolute left-3 top-3 flex items-center gap-2 md:left-4 md:top-4">
            {mode === "photo" ? (
              <select
                aria-label="Quarter"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setI(0);
                }}
                className="select-bare h-8 rounded-sm bg-white !bg-[right_10px_center] pl-3 pr-7 !text-[12px]"
              >
                {Object.keys(QUARTERS).map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            ) : (
              <span className="flex h-8 items-center gap-2 rounded-sm bg-white px-3 text-[12px] uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange" /> Live · cam {i + 1}
              </span>
            )}
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-1 md:right-4 md:top-4">
            <span className="flex h-8 items-center rounded-sm bg-white px-3 text-[12px]">
              {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button type="button" aria-label="Previous" onClick={() => go(-1)} className="flex h-8 w-8 items-center justify-center rounded-sm bg-white hover:bg-surface">
              <IconArrowLeft size={14} />
            </button>
            <button type="button" aria-label="Next" onClick={() => go(1)} className="flex h-8 w-8 items-center justify-center rounded-sm bg-white hover:bg-surface">
              <IconArrowRight size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => open("question", "Construction progress")}
            className="absolute bottom-3 left-3 flex h-8 items-center rounded-sm bg-ink px-3 text-[12px] uppercase text-white hover:bg-ink-2 md:bottom-4 md:left-4"
          >
            About the works
          </button>
        </Reveal>
      </div>
    </section>
  );
}

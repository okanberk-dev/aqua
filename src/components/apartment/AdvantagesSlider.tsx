"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";

export type Slide = { image: StaticImageData; title: string; text: string; wide?: boolean };

export function AdvantagesSlider({ slides }: { slides: Slide[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: d * ((card?.clientWidth ?? 400) + 12), behavior: "smooth" });
  };
  return (
    <div>
      <div className="mb-5 flex justify-end gap-1 xl:-mt-14 xl:mb-8 xl:pr-[28%]">
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className="flex h-9 w-9 items-center justify-center rounded-sm bg-surface-2 text-ink transition-colors hover:bg-ink hover:text-white">
          <IconArrowLeft size={14} />
        </button>
        <button type="button" aria-label="Next" onClick={() => go(1)} className="flex h-9 w-9 items-center justify-center rounded-sm bg-surface-2 text-ink transition-colors hover:bg-ink hover:text-white">
          <IconArrowRight size={14} />
        </button>
      </div>
      <ul ref={ref} className="no-scrollbar -mr-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pr-4 md:-mr-6 md:pr-6 xl:-mr-8 xl:pr-8">
        {slides.map((s) => (
          <li key={s.title} className={s.wide ? "w-[86%] shrink-0 snap-start md:w-[64%] xl:w-[58%]" : "w-[60%] shrink-0 snap-start md:w-[30%] xl:w-[22%]"}>
            <div className="relative aspect-[4/3] overflow-hidden xl:aspect-auto xl:h-[min(36vw,680px)]">
              <Image src={s.image} alt={s.title} fill placeholder="blur" sizes="(min-width: 1280px) 58vw, 86vw" className="object-cover" />
            </div>
            <div className="mt-3 grid gap-2 md:grid-cols-[1fr_1.4fr] md:gap-6">
              <p className="t-ui">{s.title}</p>
              <p className="text-[11px] leading-snug text-ash-70 xl:text-[12px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

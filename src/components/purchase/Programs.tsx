"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import cityView from "@/assets/photos/city-view.jpg";
import construction from "@/assets/photos/construction.jpg";
import hero from "@/assets/photos/hero.jpg";
import balcony from "@/assets/photos/balcony.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";
import { useLead } from "@/components/forms/LeadProvider";

const SLIDES: { image: StaticImageData; title: string; accent: string; sub: string; text: string }[] = [
  {
    image: cityView,
    title: "Mortgage",
    accent: "from 3%",
    sub: "Without increasing the price of the apartment!",
    text: "From 3% for the entire loan term – up to 30 years. Down payment from 15%.",
  },
  {
    image: construction,
    title: "Installment",
    accent: "0%",
    sub: "Pay in parts until the keys are handed over",
    text: "No overpayment and no bank: first payment from 20%, the rest in equal monthly parts.",
  },
  {
    image: hero,
    title: "Trade-in",
    accent: "in 30 days",
    sub: "Your old apartment becomes the down payment",
    text: "We evaluate and sell your apartment while the price of the new one stays fixed.",
  },
  {
    image: balcony,
    title: "IT mortgage",
    accent: "from 5%",
    sub: "For specialists of accredited IT companies",
    text: "Loan up to £900,000 for up to 30 years with a down payment from 20%.",
  },
  {
    image: genplanHighlight,
    title: "Discount",
    accent: "up to 7%",
    sub: "With 100% payment",
    text: "Pay the full price at once and get a discount on any apartment in the first stage.",
  },
];

export function Programs() {
  const [i, setI] = useState(0);
  const open = useLead();
  const s = SLIDES[i];
  const go = (d: number) => setI((x) => (x + d + SLIDES.length) % SLIDES.length);
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[12px] text-ash-40 xl:text-[13px]">
          {String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </span>
        <div className="flex gap-1">
          <button type="button" aria-label="Previous offer" onClick={() => go(-1)} className="flex h-9 w-9 items-center justify-center rounded-sm bg-surface-2 hover:bg-ink hover:text-white">
            <IconArrowLeft size={14} />
          </button>
          <button type="button" aria-label="Next offer" onClick={() => go(1)} className="flex h-9 w-9 items-center justify-center rounded-sm bg-surface-2 hover:bg-ink hover:text-white">
            <IconArrowRight size={14} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-4" aria-live="polite">
        <div className="relative aspect-[4/3.6] overflow-hidden rounded-sm md:col-span-6 md:aspect-auto md:min-h-[480px] xl:col-span-5">
          <Image key={i} src={s.image} alt="" fill placeholder="blur" sizes="(min-width: 768px) 45vw, 100vw" className="animate-[fade-in_.6s] object-cover" />
        </div>
        <div key={`c${i}`} className="flex animate-[fade-in_.6s] flex-col justify-end rounded-sm bg-surface-2 p-5 md:col-span-6 md:p-8 xl:col-span-7 xl:p-10">
          <h2 className="t-h1">
            {s.title} <span className="text-orange">{s.accent}</span>
          </h2>
          <p className="mt-4 text-[clamp(18px,1.5vw,28px)] leading-tight tracking-[-0.03em]">{s.sub}</p>
          <p className="t-body mt-6 max-w-[52ch]">{s.text}</p>
          <button type="button" onClick={() => open("request", `${s.title} ${s.accent}`)} className="btn btn-solid btn-sm mt-8 w-fit">
            Leave a request
          </button>
        </div>
      </div>
    </div>
  );
}

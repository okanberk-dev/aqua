"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";
import { useLead } from "@/components/forms/LeadProvider";
import { METHODS } from "@/lib/content/purchase";

export function Programs() {
  const [i, setI] = useState(0);
  const open = useLead();
  const m = METHODS[i];
  const go = (d: number) => setI((x) => (x + d + METHODS.length) % METHODS.length);
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[12px] text-ash-40 xl:text-[13px]">
          {String(i + 1).padStart(2, "0")} / {String(METHODS.length).padStart(2, "0")}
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
          <Image key={i} src={m.image} alt="" fill placeholder="blur" sizes="(min-width: 768px) 45vw, 100vw" className="animate-[fade-in_.6s] object-cover" />
        </div>
        <div key={`c${i}`} className="flex animate-[fade-in_.6s] flex-col justify-end rounded-sm bg-surface-2 p-5 md:col-span-6 md:p-8 xl:col-span-7 xl:p-10">
          <h2 className="t-h1">
            {m.name} <span className="text-orange">{m.accent}</span>
          </h2>
          <p className="mt-4 text-[clamp(18px,1.5vw,28px)] leading-tight tracking-[-0.03em]">{m.sub}</p>
          <p className="t-body mt-6 max-w-[52ch]">{m.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href={`/purchase/${m.slug}`} className="btn btn-solid btn-sm">
              How it works
            </Link>
            <button type="button" onClick={() => open("request", `${m.name} ${m.accent}`)} className="btn btn-line btn-sm">
              Leave a request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

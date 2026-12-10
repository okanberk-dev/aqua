"use client";

import Image from "next/image";
import { useState } from "react";
import jumper from "@/assets/illustrations/jumper.png";
import { Squiggle } from "@/components/ui/Doodles";
import { useLead } from "@/components/forms/LeadProvider";
import { cx } from "@/lib/format";
import Link from "next/link";
import { METHODS } from "@/lib/content/purchase";

const ORDER = ["full-payment", "installment", "trade-in", "remote-purchase"] as const;
const WAYS = ORDER.map((slug) => METHODS.find((m) => m.slug === slug)!);

export function PurchaseWays() {
  const [i, setI] = useState(2);
  const open = useLead();
  const w = WAYS[i];
  return (
    <div className="grid-12 gap-y-2">
      <div role="tablist" aria-label="Ways to purchase" className="col-span-4 grid grid-cols-2 gap-2 md:col-span-12 md:grid-cols-4 xl:col-span-4 xl:grid-cols-1">
        {WAYS.map((x, n) => (
          <button
            key={x.label.join(" ")}
            role="tab"
            type="button"
            aria-selected={i === n}
            onClick={() => setI(n)}
            className={cx(
              "flex min-h-[130px] flex-col justify-between rounded-sm p-4 text-left transition-colors xl:min-h-[164px] xl:p-5",
              i === n ? "bg-ink text-white" : "bg-surface-2 text-ink hover:bg-surface",
            )}
          >
            <span className="text-[12px] opacity-60 xl:text-[13px]">{String(n + 1).padStart(2, "0")}</span>
            <span className="relative w-fit text-[clamp(18px,1.6vw,30px)] uppercase leading-[1.05] tracking-[-0.04em]">
              {x.label.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              {i === n && <Squiggle className="absolute -bottom-2 -left-1 h-4 w-[120%]" instant duration={900} delay={0} />}
            </span>
          </button>
        ))}
      </div>

      <div role="tabpanel" className="relative col-span-4 flex min-h-[460px] overflow-hidden rounded-sm bg-slate text-white md:col-span-12 xl:col-span-8">
        <div key={i} className="relative z-10 flex animate-[fade-in_.6s] flex-col justify-center p-6 md:p-12 xl:w-[74%] xl:pl-[11%]">
          <h3 className="text-[clamp(24px,2.2vw,42px)] font-light uppercase leading-[1.05] tracking-[-0.04em]">
            {w.name} <span className="text-apricot">{w.accent}</span>
          </h3>
          <p className="mt-4 text-[clamp(16px,1.3vw,24px)] leading-tight tracking-[-0.03em]">{w.sub}</p>
          <p className="mt-6 max-w-[52ch] text-[12px] leading-snug text-white/75 xl:text-[13px]">{w.summary}</p>
          <div className="mt-10 flex flex-wrap gap-2">
            <Link href={`/purchase/${w.slug}`} className="btn btn-white btn-sm">
              How it works
            </Link>
            <button type="button" onClick={() => open("request", w.name)} className="btn btn-solid btn-sm">
              Leave a request
            </button>
          </div>
        </div>
        <Image
          src={jumper}
          alt=""
          sizes="240px"
          className="pointer-events-none absolute bottom-6 right-6 w-[90px] opacity-90 md:w-[140px] xl:bottom-[8%] xl:right-[6%] xl:w-[16%]"
        />
      </div>
    </div>
  );
}

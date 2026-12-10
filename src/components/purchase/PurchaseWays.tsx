"use client";

import Image from "next/image";
import { useState } from "react";
import jumper from "@/assets/illustrations/jumper.png";
import { Squiggle } from "@/components/ui/Doodles";
import { useLead } from "@/components/forms/LeadProvider";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";

const WAYS = [
  {
    label: ["100%", "prepayment"],
    title: "Pay the full price at once and get a discount of up to 7%.",
    text: "The price is fixed in the contract on the day of payment. Suitable for buyers with their own funds or after selling a property.",
  },
  {
    label: ["Installment", "plan"],
    title: "Interest-free installments until the keys are handed over.",
    text: "First payment from 20%, the remaining amount is divided into equal monthly payments without overpayment and without a bank.",
  },
  {
    label: ["Trade-in"],
    title: `Exchange your apartment for an apartment or commercial space in ${site.brand}.`,
    text: `We take care of selling your old apartment. All you have to do is choose the area of ${site.brand} Residence in which you would like to live or build your business.`,
  },
  {
    label: ["Remote", "purchase"],
    title: "Buy an apartment without visiting the office – online and safe.",
    text: "Choose an apartment, sign the contract with an electronic signature and pay through a secure bank account from anywhere.",
  },
];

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
          <h3 className="text-[clamp(24px,2.2vw,42px)] font-light uppercase leading-[1.05] tracking-[-0.04em]">{w.title}</h3>
          <p className="mt-8 max-w-[52ch] text-[12px] leading-snug text-white/75 xl:text-[13px]">{w.text}</p>
          <button type="button" onClick={() => open("request", w.label.join(" "))} className="btn btn-solid btn-sm mt-10 w-fit">
            Leave a request
          </button>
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

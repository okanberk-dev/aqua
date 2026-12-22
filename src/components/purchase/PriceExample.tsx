import Link from "next/link";
import { PlanImage } from "@/components/plan/PlanImage";
import { APARTMENTS, monthsToKeys, mortgageFrom, nameOf, titleOf, type Apartment } from "@/lib/apartments";
import type { Method } from "@/lib/content/purchase";
import { cx, money, monthlyPayment } from "@/lib/format";

const cheapest = (list: Apartment[]) => list.reduce((a, b) => (b.price < a.price ? b : a));

type Example = {
  home: Apartment;
  /** the solid part of the bar, in pounds */
  first: number;
  firstText: string;
  /** what the rest of the price is; `parts` splits it into equal payments */
  restText: string;
  parts?: number;
  result: string;
  note: string;
};

/** Every figure is worked out from the catalogue, except the value of the visitor’s own home in the trade-in. */
const EXAMPLES: Partial<Record<Method["slug"], () => Example>> = {
  mortgage: () => {
    const home = cheapest(APARTMENTS);
    return {
      home,
      first: home.price * 0.15,
      firstText: "you pay now",
      restText: "comes from the bank",
      result: `About ${money(mortgageFrom(home.price))} a\u00a0month`,
      note: "15% deposit, then 30 years at 3% a year on the family programme.",
    };
  },
  installment: () => {
    const home = cheapest(APARTMENTS);
    const months = monthsToKeys(home.keys);
    return {
      home,
      first: home.price * 0.2,
      firstText: "you pay now",
      restText: `in ${months} equal parts`,
      parts: months,
      result: `${money(monthlyPayment(home.price * 0.8, 0, months / 12))} a\u00a0month for ${months}\u00a0months`,
      note: `20% first, no interest, and the last payment is due before the keys in ${home.keys}.`,
    };
  },
  "trade-in": () => {
    const home = cheapest(APARTMENTS.filter((a) => a.rooms === 3));
    const own = Math.round((home.price * 0.7) / 5000) * 5000;
    return {
      home,
      first: own,
      firstText: "your home sells for",
      restText: "is left to pay",
      result: `About ${money(monthlyPayment(home.price - own, 3, 30))} a\u00a0month for the rest`,
      note: `If you put the difference on a 30-year mortgage at 3% a year. ${money(own)} is only an example; an agent values your home within 2 days.`,
    };
  },
  "full-payment": () => {
    const home = cheapest(APARTMENTS);
    return {
      home,
      first: home.price * 0.93,
      firstText: "you pay once",
      restText: "you save",
      result: `${money(home.price * 0.07)} less than the list price`,
      note: `The home is in House ${home.house}, where the discount for paying in full is 7%.`,
    };
  },
};

/** One real home and how its price is paid: solid is what you put in first, outlined is the rest. */
export function PriceExample({ slug, className }: { slug: Method["slug"]; className?: string }) {
  const x = EXAMPLES[slug]?.();
  if (!x) return null;
  const share = (x.first / x.home.price) * 100;
  const parts = x.parts ?? 1;
  return (
    <figure className={cx("on-dusk flex flex-col bg-dusk px-5 py-7 md:px-10 md:py-10", className)}>
      <div className="flex items-end gap-6 md:gap-10">
        <PlanImage layout={x.home.layout} alt={`Floor plan of ${nameOf(x.home).toLowerCase()}`} eager className="h-[132px] w-auto md:h-[clamp(150px,15vw,220px)]" />
        <figcaption>
          <p>For example</p>
          <p className="t-h3 mt-1">
            <Link href={`/apartments/${x.home.id}`} className="link">
              {nameOf(x.home)}
            </Link>
          </p>
          <p className="mt-1">
            {titleOf(x.home)}
            <br />
            {money(x.home.price)}
          </p>
        </figcaption>
      </div>

      <div className="mt-9 md:mt-auto md:pt-12">
        <div className="flex justify-between gap-6 leading-snug">
          <p>
            <span className="t-fig block text-[clamp(22px,2.2vw,32px)]">{money(x.first)}</span>
            {x.firstText}
          </p>
          <p className="text-right">
            <span className="t-fig block text-[clamp(22px,2.2vw,32px)]">{money(x.home.price - x.first)}</span>
            {x.restText}
          </p>
        </div>
        <div aria-hidden className="mt-3 flex h-6 gap-[2px]">
          <span className="bg-lake" style={{ width: `${share}%` }} />
          {Array.from({ length: parts }, (_, i) => (
            <span key={i} className={cx("flex-1 border-[1.5px] border-lake bg-white", i === parts - 1 && "rounded-r-[4px]")} />
          ))}
        </div>
        <p className="t-h3 mt-6">{x.result}</p>
        <p className="mt-1 max-w-[56ch]">{x.note}</p>
      </div>
    </figure>
  );
}

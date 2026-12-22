import Link from "next/link";
import type { CSSProperties } from "react";
import { PlanImage } from "@/components/plan/PlanImage";
import { ScaleBar } from "@/components/plan/ScaleBar";
import { FINISH, nameOf, pricePerM2, titleOf, type Apartment } from "@/lib/apartments";
import { cx, money } from "@/lib/format";
import { CompareButton, SaveButton } from "./actions";

/**
 * A home in a list, one <li>. The plan stands on a line at a scale shared with the other cards
 * (`widest`, in cm), so a larger home looks larger. The card takes two rows of the list, one for the
 * plan and one for the text, which keeps the lines of neighbours level however tall their plans are.
 */
function HomeCard({ a, widest, eager }: { a: Apartment; widest: number; eager?: boolean }) {
  const share = a.layout.w / widest;
  // a narrow plan leaves room for the text beside it on phones
  const beside = share < 0.4;
  return (
    <li
      className={cx(
        "group relative row-span-2 grid grid-rows-subgrid gap-y-0",
        beside && "max-sm:row-span-1 max-sm:grid-cols-[var(--w)_1fr] max-sm:grid-rows-none max-sm:items-end max-sm:gap-x-5 max-sm:border-b-[1.5px] max-sm:border-lake max-sm:pb-4",
      )}
      style={{ "--w": `${(share * 100).toFixed(2)}%` } as CSSProperties}
    >
      <PlanImage layout={a.layout} alt={`Floor plan of ${nameOf(a).toLowerCase()}`} eager={eager} className={cx("block h-auto w-[var(--w)] self-end", beside && "max-sm:w-full")} />
      <div className={cx("mt-4 border-t-[1.5px] border-lake pt-4", beside && "max-sm:mt-0 max-sm:border-0 max-sm:pt-0")}>
        {/* next to a narrow plan the buttons may not fit beside the price; then they go above it */}
        <div className="flex flex-wrap-reverse items-start gap-x-3">
          <p className="flex flex-1 basis-28 flex-wrap items-baseline gap-x-3">
            <span className="t-fig text-[24px]">{money(a.price)}</span>
            {a.oldPrice && (
              <s className="leading-none text-lake-soft">
                <span className="sr-only">was </span>
                {money(a.oldPrice)}
              </s>
            )}
          </p>
          <div className="relative z-10 -my-2 -mr-1.5 ml-auto flex">
            <CompareButton id={a.id} />
            <SaveButton id={a.id} />
          </div>
        </div>
        <h3 className="mt-1.5 font-semibold">
          <Link href={`/apartments/${a.id}`} prefetch={false} className="decoration-[1.5px] underline-offset-[0.24em] after:absolute after:inset-0 after:content-[''] group-hover:underline">
            {titleOf(a)}
          </Link>
        </h3>
        <p className="mt-1 leading-snug text-lake-soft">
          {nameOf(a)} in House {a.house}
          <br />
          Floor {a.floor} of {a.floors}, <span className="whitespace-nowrap">keys {a.keys}</span>
          <br />
          {FINISH[a.finish].name}, <span className="whitespace-nowrap">{money(pricePerM2(a))} per m²</span>
        </p>
      </div>
    </li>
  );
}

/** what fills the width of a card, in cm: the widest plan of the list, but at least 11.4 m so that a list of studios stays small */
export const widestOf = (list: { layout: { w: number } }[]) => Math.max(1140, ...list.map((a) => a.layout.w));

const GRID = "grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-16";

/** Homes with their plans at one scale, and the scale itself. `eager` is the number of plans to load at once. */
export function HomeList({ homes, widest = widestOf(homes), eager = 0 }: { homes: Apartment[]; widest?: number; eager?: number }) {
  return (
    <>
      <div className={cx(GRID, "mb-8")}>
        <ScaleBar max={{ w: widest }} />
      </div>
      <ul className={cx(GRID, "gap-y-10 sm:gap-y-14")}>
        {homes.map((a, i) => (
          <HomeCard key={a.id} a={a} widest={widest} eager={i < eager} />
        ))}
      </ul>
    </>
  );
}

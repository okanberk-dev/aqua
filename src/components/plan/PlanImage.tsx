import Image from "next/image";
import type { CSSProperties } from "react";
import type { Layout } from "@/lib/apartments";

/** A floor plan as a picture: /plans/<key>.svg, drawn from lib/plans.ts. */
export function PlanImage({ layout, alt, className, style, eager }: { layout: Pick<Layout, "key" | "w" | "h">; alt: string; className?: string; style?: CSSProperties; eager?: boolean }) {
  return <Image src={`/plans/${layout.key}.svg`} width={layout.w} height={layout.h} alt={alt} unoptimized loading={eager ? "eager" : "lazy"} className={className} style={style} />;
}

/** the smallest frame in cm that holds every plan of a list */
export const frameOf = (list: { layout: { w: number; h: number } }[]) => ({ w: Math.max(1, ...list.map((a) => a.layout.w)), h: Math.max(1, ...list.map((a) => a.layout.h)) });

/**
 * A plan at a scale shared with its neighbours, so a larger home looks larger.
 * `max` is the frame of all of them (see frameOf); the plan stands on the bottom line.
 */
export function PlanToScale({ layout, alt, max, eager }: { layout: Layout; alt: string; max: { w: number; h: number }; eager?: boolean }) {
  return (
    <span className="flex w-full items-end justify-center" style={{ aspectRatio: `${max.w} / ${max.h}` }}>
      <span className="block" style={{ width: `${(layout.w / max.w) * 100}%` }}>
        <PlanImage layout={layout} alt={alt} eager={eager} className="block h-auto w-full" />
      </span>
    </span>
  );
}

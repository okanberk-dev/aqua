import type { ReactNode } from "react";
import { cap, cx } from "@/lib/format";

/** Facts as name and value, one pair a line. */
export function Facts({ items, className, dark }: { items: [string, ReactNode][]; className?: string; dark?: boolean }) {
  return (
    <dl className={cx("border-t", dark ? "border-white/30" : "border-line", className)}>
      {items.map(([k, v]) => (
        <div key={k} className={cx("flex items-baseline justify-between gap-6 border-b py-3", dark ? "border-white/30" : "border-line")}>
          <dt className={cx("max-w-[52%] shrink-0", dark ? "text-foam" : "text-lake-soft")}>{k}</dt>
          <dd className="t-fig text-right text-[18px]">{typeof v === "string" ? cap(v) : v}</dd>
        </div>
      ))}
    </dl>
  );
}

import { cx } from "@/lib/format";

/** Key facts as a definition list – short, quotable statements. */
export function Facts({ items, className, dark }: { items: [string, string][]; className?: string; dark?: boolean }) {
  return (
    <dl className={cx("grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-5", className)}>
      {items.map(([k, v]) => (
        <div key={k} className={cx("border-t pt-3", dark ? "border-white/20" : "border-ash-12")}>
          <dt className={cx("text-[11px] uppercase xl:text-[12px]", dark ? "text-white/50" : "text-ash-40")}>{k}</dt>
          <dd className="mt-2 text-[15px] leading-tight tracking-[-0.02em] xl:text-[18px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

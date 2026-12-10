"use client";

import { useCompare } from "@/lib/compare";
import { cx } from "@/lib/format";

export function CompareButton({ id, className, label = true }: { id: number; className?: string; label?: boolean }) {
  const { has, toggle } = useCompare();
  const on = has(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? "Remove from comparison" : "Add to comparison"}
      title={on ? "Remove from comparison" : "Compare"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      className={cx(
        "flex items-center justify-center gap-1.5 transition-colors",
        on ? "text-ink" : "text-ash-40 hover:text-ink",
        className,
      )}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M5 20V10M12 20V4M19 20v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        {on && <circle cx="19" cy="6" r="3.2" fill="var(--color-teal)" />}
      </svg>
      {label && <span className="text-[11px] uppercase xl:text-[12px]">{on ? "In comparison" : "Compare"}</span>}
    </button>
  );
}

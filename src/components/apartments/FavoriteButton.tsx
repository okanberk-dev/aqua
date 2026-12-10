"use client";

import { useFavorites } from "@/lib/favorites";
import { IconHeart } from "@/components/ui/Icons";
import { cx } from "@/lib/format";

export function FavoriteButton({ id, className, light }: { id: number; className?: string; light?: boolean }) {
  const { has, toggle } = useFavorites();
  const on = has(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? "Remove from favourites" : "Add to favourites"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      className={cx(
        "flex items-center justify-center transition-[color,transform] duration-300 active:scale-90",
        on ? (light ? "text-apricot" : "text-ink") : light ? "text-white/80 hover:text-white" : "text-ash-25 hover:text-ash-50",
        className,
      )}
    >
      <IconHeart size={22} />
    </button>
  );
}

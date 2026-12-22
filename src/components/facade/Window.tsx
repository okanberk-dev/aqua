import type { Apartment } from "@/lib/apartments";
import { BAY, FLOOR, LIT, LIT_PARTS, windowOf } from "@/lib/facade";

/**
 * A lit window that opens the page of its home. The transparent rect makes the whole bay clickable.
 * It is a shortcut for the pointer: the drawing around it is hidden from screen readers and the
 * keyboard, because every page with one also lists the same homes as text links.
 */
export function Window({ a, i = 0, off, active }: { a: Apartment; i?: number; off?: boolean; active?: boolean }) {
  const w = windowOf(a);
  return (
    <a href={`/apartments/${a.id}`} data-id={a.id} tabIndex={-1} className="home-window" data-off={off ? "" : undefined} style={{ ["--i" as string]: i }}>
      <rect x={w.x + w.w / 2 - BAY / 2} y={w.y + w.h / 2 - FLOOR / 2} width={BAY} height={FLOOR} fill="transparent" />
      <Light a={a} />
      {active && <rect x={w.x - 1.5} y={w.y - 1.5} width={w.w + 3} height={w.h + 3} fill="none" stroke="#fff" strokeWidth={1.5} />}
    </a>
  );
}

/** the lit window alone, without a link */
export function Light({ a }: { a: Apartment }) {
  const w = windowOf(a);
  return (
    <>
      <rect x={w.x} y={w.y} width={w.w} height={w.h} fill={LIT} />
      <rect x={w.x + w.w / 2 - 0.4} y={w.y} width={0.8} height={w.h} fill={LIT_PARTS.mullion} />
      {w.balcony && <rect x={w.x - 2} y={w.y + w.h - 4} width={w.w + 4} height={5} fill={LIT_PARTS.basket} />}
    </>
  );
}

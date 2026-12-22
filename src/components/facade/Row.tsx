import type { Apartment } from "@/lib/apartments";
import { ROW, rowScene, windowLink } from "@/lib/facade";
import { cx } from "@/lib/format";

/**
 * The six houses in a row with the given homes lit; each lit window opens its home. Belongs on `dusk`.
 * The drawing is a shortcut for the pointer: the page next to it says and links the same.
 */
export function Row({ lit, className }: { lit: Apartment[]; className?: string }) {
  return (
    <div className={cx("no-scrollbar overflow-x-auto overscroll-x-contain", className)}>
      <div className="mx-auto w-full min-w-[980px] max-w-[1536px]">
        <svg
          viewBox={`0 ${ROW.top} ${ROW.width} ${ROW.ground - ROW.top}`}
          aria-hidden
          className="block w-full lg:overflow-visible"
          dangerouslySetInnerHTML={{ __html: rowScene(lit, (a) => windowLink(a)) }}
        />
      </div>
    </div>
  );
}

import { Scene } from "@/components/facade/Scene";
import { PlanImage } from "@/components/plan/PlanImage";
import { ONE_OF_EACH } from "@/lib/apartments";
import { cx } from "@/lib/format";

const TOTAL = ONE_OF_EACH.reduce((n, l) => n + l.w, 0);

/** one plan of each size on the same line, at one scale */
function Plans({ eager }: { eager?: boolean }) {
  return (
    <div className="flex h-full items-center justify-center bg-mist px-[5%]">
      <div className="flex w-full max-w-[1200px] items-end justify-between border-b-[1.5px] border-lake">
        {ONE_OF_EACH.map((l) => (
          <div key={l.key} style={{ width: `${(l.w / TOTAL) * 91}%` }}>
            <PlanImage layout={l} alt="" eager={eager} className="block h-auto w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Guides open with a drawing made from the data of the site, not with a stock photo.
 * It only decorates: the text of the guide says the same.
 */
export function PostArt({ slug, className, eager }: { slug: string; className?: string; eager?: boolean }) {
  return (
    <div aria-hidden className={cx("overflow-hidden bg-dusk", className)}>
      {slug === "how-to-choose-a-layout" ? (
        <Plans eager={eager} />
      ) : slug === "blue-lake-neighbourhood-guide" ? (
        <Scene name="lake" eager={eager} className="h-full w-full object-cover" />
      ) : (
        <Scene name="building" eager={eager} className="h-full w-full object-cover object-bottom" />
      )}
    </div>
  );
}

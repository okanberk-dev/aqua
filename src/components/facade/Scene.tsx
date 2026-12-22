import { ROW } from "@/lib/facade";
import { LAKE, buildingScene, lakeScene } from "@/lib/scenes";
import { cx } from "@/lib/format";

/** Blue Lake at dusk. It fills its box and keeps the shore in the middle. */
export function LakeScene({ label, className }: { label?: string; className?: string }) {
  return (
    <svg
      viewBox={`0 130 ${LAKE.width} 560`}
      preserveAspectRatio="xMidYMid slice"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cx("block w-full bg-dusk", className)}
      dangerouslySetInnerHTML={{ __html: lakeScene() }}
    />
  );
}

/** The row of houses from House 5 to House 1, as far as each of them is built, standing on the bottom edge of its box. */
export function BuildingScene({ className }: { className?: string }) {
  return <svg aria-hidden viewBox={`364 22 1076 ${ROW.ground - 22}`} preserveAspectRatio="xMidYMax slice" className={cx("block w-full bg-dusk", className)} dangerouslySetInnerHTML={{ __html: buildingScene() }} />;
}

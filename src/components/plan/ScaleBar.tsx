/** Two metres at the scale of the plans beside it; the parent must be as wide as a plan frame. */
export function ScaleBar({ max, metres = 2, text = `${metres} metres. All plans are drawn at this scale.` }: { max: { w: number }; metres?: number; text?: string }) {
  return (
    <p className="t-small flex items-center gap-3 text-lake-soft">
      <span aria-hidden className="h-2 shrink-0 border-x-[1.5px] border-b-[1.5px] border-lake" style={{ width: `${((metres * 100) / max.w) * 100}%` }} />
      <span>{text}</span>
    </p>
  );
}

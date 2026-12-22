import type { ReactNode } from "react";
import { keep } from "@/components/ui/keep";
import { cx } from "@/lib/format";

export function SectionHead({ title, text, id, action, className }: { title: ReactNode; text?: ReactNode; id?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx("mb-8 flex flex-col gap-x-12 gap-y-6 md:mb-12 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div>
        <h2 id={id} className="t-h2 max-w-[24ch]">
          {keep(title)}
        </h2>
        {text && <p className="t-lead mt-4 max-w-[62ch]">{keep(text)}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

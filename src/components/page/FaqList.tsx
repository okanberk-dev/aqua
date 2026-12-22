import { IconChevronDown } from "@/components/ui/Icons";
import { keep } from "@/components/ui/keep";
import type { QA } from "@/lib/content/purchase";

/** Questions that open on their own, without JavaScript. The structured data is added by the page. */
export function FaqList({ items, open = 0 }: { items: QA[]; open?: number }) {
  return (
    <div className="border-t border-line">
      {items.map((x, i) => (
        <details key={x.q} open={i < open} className="group border-b border-line">
          <summary className="flex min-h-[64px] items-center justify-between gap-6 py-4">
            <h3 className="t-h3">{keep(x.q)}</h3>
            <IconChevronDown size={24} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="max-w-[68ch] pb-7">{keep(x.a)}</p>
        </details>
      ))}
    </div>
  );
}

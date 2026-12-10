import type { QA } from "@/lib/content/purchase";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPage } from "@/lib/schema";

/** Accessible accordion of questions. With `schemaPath` it also emits FAQPage structured data. */
export function FaqList({ items, schemaPath, open = 0 }: { items: QA[]; schemaPath?: string; open?: number }) {
  return (
    <div className="border-t border-ash-12">
      {schemaPath && <JsonLd data={faqPage(items, schemaPath)} />}
      {items.map((x, i) => (
        <details key={x.q} open={i < open} className="group border-b border-ash-12">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[16px] leading-snug tracking-[-0.02em] xl:text-[20px]">{x.q}</h3>
            <span aria-hidden className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-surface-2 text-[16px] leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="t-body max-w-[70ch] pb-6 !text-[13px] xl:!text-[15px]">{x.a}</p>
        </details>
      ))}
    </div>
  );
}

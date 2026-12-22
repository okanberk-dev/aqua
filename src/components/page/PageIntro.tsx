import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { keep } from "@/components/ui/keep";
import { date } from "@/lib/format";
import { site } from "@/lib/site";

/** every path starts at the site itself */
export const crumbs = (...rest: Crumb[]): Crumb[] => [{ href: "/", label: site.name }, ...rest];

export function Updated({ on = site.updatedAt, className }: { on?: string; className?: string }) {
  return (
    <p className={className ?? "t-small text-lake-soft"}>
      Updated <time dateTime={on}>{date(on)}</time>
    </p>
  );
}

/**
 * Top of a page: the path, the headline and the answer in short. `data-answer` marks the
 * paragraph for voice assistants (see `speakable` in lib/schema.ts).
 */
export function PageIntro({ path, title, lead, updated, children }: { path: Crumb[]; title: ReactNode; lead?: ReactNode; updated?: string | boolean; children?: ReactNode }) {
  return (
    <header className="wrap pb-12 pt-5 md:pb-16 md:pt-7">
      <Breadcrumbs items={path} />
      <div className="mt-7 grid gap-x-12 gap-y-6 md:mt-12 lg:grid-cols-12 lg:items-end">
        <h1 className="t-h1 lg:col-span-7">{keep(title)}</h1>
        {lead && (
          <div className="lg:col-span-5">
            <p data-answer className="t-lead max-w-[62ch]">
              {keep(lead)}
            </p>
            {updated && <Updated on={typeof updated === "string" ? updated : undefined} className="t-small mt-4 text-lake-soft" />}
          </div>
        )}
      </div>
      {children}
    </header>
  );
}

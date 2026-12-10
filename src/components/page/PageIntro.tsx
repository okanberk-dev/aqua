import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/lib/site";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Standard top of a content page: breadcrumbs, H1 and a short answer-first summary
 * (the paragraph search engines and AI assistants are most likely to quote).
 */
export function PageIntro({
  crumbs,
  title,
  lead,
  updated = true,
  aside,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: ReactNode;
  lead?: ReactNode;
  updated?: boolean | string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const date = typeof updated === "string" ? updated : site.updatedAt;
  return (
    <header className="wrap pb-10 pt-4 md:pb-14 xl:pb-16">
      <Breadcrumbs items={crumbs} />
      <div className="grid-12 mt-8 gap-y-6 md:mt-10 xl:mt-14">
        <h1 className="t-h1 col-span-4 anim-rise md:col-span-8 xl:col-span-7">{title}</h1>
        {aside && <div className="col-span-4 md:col-span-4 xl:col-span-4 xl:col-start-9">{aside}</div>}
        {lead && (
          <div className="col-span-4 md:col-span-8 xl:col-span-6">
            <p className="text-[15px] leading-[1.45] tracking-[-0.01em] text-ash-70 xl:text-[17px]">{lead}</p>
            {updated && (
              <p className="t-label mt-4">
                Updated <time dateTime={date}>{fmt.format(new Date(`${date}T12:00:00Z`))}</time>
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

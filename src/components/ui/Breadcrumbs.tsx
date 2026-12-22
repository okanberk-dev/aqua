import Link from "next/link";
import { cx } from "@/lib/format";

export type Crumb = { href?: string; label: string };

/** The path to a page. Its structured data comes from pageGraph() in lib/schema.ts. */
export function Breadcrumbs({ items, dark, className }: { items: Crumb[]; dark?: boolean; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("t-small", className)}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-x-2">
              {it.href && !last ? (
                <Link href={it.href} className="flex min-h-8 items-center underline decoration-1 underline-offset-4 hover:decoration-2">
                  {it.label}
                </Link>
              ) : (
                <span aria-current="page" className={dark ? "text-foam" : "text-lake-soft"}>
                  {it.label}
                </span>
              )}
              {!last && (
                <span aria-hidden className={dark ? "text-foam" : "text-field"}>
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

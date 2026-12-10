import Link from "next/link";
import { cx } from "@/lib/format";
import { breadcrumbList } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";

export function Breadcrumbs({
  items,
  light,
  className,
}: {
  items: { href?: string; label: string }[];
  light?: boolean;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cx("no-scrollbar overflow-x-auto", className)}>
      <JsonLd data={breadcrumbList(items)} />
      <ol className="flex items-center whitespace-nowrap text-[11px] uppercase tracking-[-0.02em] xl:text-[12px]">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center">
              {i > 0 && <span className={cx("mx-3 h-3 w-px", light ? "bg-white/40" : "bg-ash-25")} aria-hidden />}
              {it.href && !last ? (
                <Link href={it.href} className={cx("transition-opacity hover:opacity-60", light ? "text-white" : "text-ink")}>
                  {it.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={light ? "text-white/50" : "text-ash-40"}>
                  {it.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

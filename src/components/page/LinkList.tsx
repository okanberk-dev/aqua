import Link from "next/link";
import { keep } from "@/components/ui/keep";
import { cx } from "@/lib/format";

/** Links to related pages with a line about each. */
export function LinkList({ links, className }: { links: { href: string; title: string; text?: string }[]; className?: string }) {
  return (
    <ul className={cx("grid gap-x-12 sm:grid-cols-2", links.length % 3 === 0 && "lg:grid-cols-3", links.length === 4 && "lg:grid-cols-4", className)}>
      {links.map((l) => (
        <li key={l.href} className="border-t border-line">
          <Link href={l.href} className="group block h-full py-5">
            <span className="t-h3 underline decoration-field decoration-[1.5px] underline-offset-[0.24em] group-hover:decoration-lake group-hover:decoration-[3px]">{keep(l.title)}</span>
            {l.text && <span className="mt-2 block max-w-[44ch] text-lake-soft">{keep(l.text)}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

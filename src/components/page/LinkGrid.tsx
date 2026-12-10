import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icons";
import { cx } from "@/lib/format";

export function LinkGrid({ links, cols = 3 }: { links: { href: string; title: string; text?: string; meta?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={cx("grid grid-cols-1 gap-2 sm:grid-cols-2", cols === 3 && "xl:grid-cols-3", cols === 4 && "xl:grid-cols-4")}>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="group flex h-full min-h-[150px] flex-col justify-between rounded-sm bg-surface-2 p-5 transition-colors hover:bg-ink hover:text-white xl:min-h-[190px] xl:p-6">
            <span className="flex items-start justify-between gap-4">
              <span className="text-[clamp(18px,1.5vw,28px)] uppercase leading-[1.05] tracking-[-0.04em]">{l.title}</span>
              <IconArrowRight size={16} className="mt-1 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-6 flex items-end justify-between gap-4">
              {l.text && <span className="max-w-[40ch] text-[12px] leading-snug opacity-70 xl:text-[13px]">{l.text}</span>}
              {l.meta && <span className="t-label shrink-0 group-hover:text-white/60">{l.meta}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

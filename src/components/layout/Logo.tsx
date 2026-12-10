import Link from "next/link";
import { site } from "@/lib/site";
import { Ring } from "@/components/ui/Doodles";
import { cx } from "@/lib/format";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.logo.join(" ")} – home`}
      className={cx(
        "group relative inline-flex h-9 items-center px-5 text-[12px] tracking-[-0.02em] md:text-[13px] xl:h-10 xl:text-[14px]",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      <span className="relative z-10 whitespace-nowrap">
        {site.logo[0]}
        <span className="mx-[0.35ch] inline-block translate-y-[-0.1em]">•</span>
        {site.logo[1]}
      </span>
      <Ring
        className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:rotate-[-3deg] group-hover:scale-[1.04]"
        width={1.4}
        delay={150}
        instant
      />
    </Link>
  );
}

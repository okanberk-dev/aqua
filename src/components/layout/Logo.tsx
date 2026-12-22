import Link from "next/link";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";

/** The mark: a small house with four windows, one of them lit. */
export function Mark({ dark, className }: { dark?: boolean; className?: string }) {
  const pane = dark ? "rgb(255 255 255 / 0.22)" : "#47666d";
  return (
    <svg viewBox="0 0 26 32" aria-hidden className={className}>
      <rect width="26" height="32" fill={dark ? "rgb(255 255 255 / 0.14)" : "#12363d"} />
      <rect x="5" y="5" width="7" height="9" fill={pane} />
      <rect x="14" y="5" width="7" height="9" fill="#fcc97e" />
      <rect x="5" y="18" width="7" height="9" fill={pane} />
      <rect x="14" y="18" width="7" height="9" fill={pane} />
    </svg>
  );
}

export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cx("inline-flex items-center gap-2.5 max-[359px]:gap-2", className)}>
      <Mark dark={dark} className="h-8 w-auto" />
      <span className="whitespace-nowrap font-display text-[20px] font-medium max-[359px]:text-[17px] leading-none tracking-[-0.01em]">{site.name}</span>
    </Link>
  );
}

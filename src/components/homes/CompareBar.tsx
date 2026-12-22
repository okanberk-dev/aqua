"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconClose } from "@/components/ui/Icons";
import { useCompare } from "@/lib/compare";
import { plural } from "@/lib/format";

/** Appears once a home is added to the comparison. */
export function CompareBar() {
  const { ids, clear } = useCompare();
  const pathname = usePathname();
  if (!ids.length || pathname === "/compare") return null;
  return (
    <div role="region" aria-label="Comparison" className="compare-bar on-dark no-print fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 animate-[float-in_160ms_var(--ease-out)] items-center gap-2 whitespace-nowrap rounded-full bg-lake p-1.5 pl-5 text-white shadow-float md:bottom-6">
      <span className="text-[16px]">{ids.length === 1 ? "1 home, add another" : plural(ids.length, "home")}</span>
      <Link href="/compare" className="btn btn-lamp btn-sm">
        Compare
      </Link>
      <button type="button" onClick={clear} aria-label="Clear the comparison" className="btn-icon">
        <IconClose size={20} />
      </button>
    </div>
  );
}

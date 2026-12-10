"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCompare } from "@/lib/compare";

/** Floating pill that appears once at least one apartment is added to the comparison. */
export function CompareBar() {
  const { ids, clear } = useCompare();
  const pathname = usePathname();
  if (!ids.length || pathname === "/compare") return null;
  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 animate-[rise-in_.4s] items-center gap-1 rounded-full bg-ink p-1 pl-4 text-white shadow-[0_10px_40px_rgb(0_0_0/0.25)] md:bottom-6">
      <span className="text-[12px] uppercase">
        {ids.length} / 4 to compare
      </span>
      <Link href="/compare" className="ml-2 rounded-full bg-apricot px-4 py-2 text-[12px] uppercase text-ink hover:bg-white">
        Compare
      </Link>
      <button type="button" onClick={clear} aria-label="Clear comparison" className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:text-white">
        ×
      </button>
    </div>
  );
}

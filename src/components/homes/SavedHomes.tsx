"use client";

import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { APARTMENTS } from "@/lib/apartments";
import { useCompare } from "@/lib/compare";
import { useFavorites } from "@/lib/favorites";
import { plural } from "@/lib/format";
import { HomeList } from "./HomeCard";

export function SavedHomes({ empty }: { empty: ReactNode }) {
  const { ids, ready, clear } = useFavorites();
  const compare = useCompare();
  const list = useMemo(() => APARTMENTS.filter((a) => ids.includes(a.id)), [ids]);

  if (!ready) return <div className="min-h-[60vh]" aria-busy="true" />;
  if (!list.length) return empty;

  const addAll = () => list.slice(0, compare.max).forEach((a) => !compare.has(a.id) && compare.toggle(a.id));
  return (
    <div className="wrap pb-20 md:pb-32">
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 md:mb-10">
        <h2 className="t-h3">{plural(list.length, "saved home")}</h2>
        {list.length > 1 && (
          <Link href="/compare" className="btn btn-line btn-sm" onClick={addAll}>
            Compare {list.length > compare.max ? `the first ${compare.max}` : "them"}
          </Link>
        )}
        <button type="button" className="link min-h-11 font-semibold" onClick={clear}>
          Remove all
        </button>
      </div>
      <HomeList homes={list} />
    </div>
  );
}

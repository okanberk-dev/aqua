"use client";

import Link from "next/link";
import { useMemo } from "react";
import { APARTMENTS } from "@/lib/apartments";
import { useFavorites } from "@/lib/favorites";
import { ApartmentCard } from "./ApartmentCard";
import { IconHeart } from "@/components/ui/Icons";

export function FavoritesList() {
  const { ids } = useFavorites();
  const list = useMemo(() => APARTMENTS.filter((a) => ids.includes(a.id)), [ids]);

  if (!list.length) {
    return (
      <div className="flex flex-col items-start gap-5 border-t border-ash-12 py-16">
        <p className="t-h3 max-w-[28ch]">You have not added any apartments yet</p>
        <p className="t-body flex items-center gap-2">
          Tap <IconHeart size={16} className="text-ash-40" /> on any apartment card to keep it here.
        </p>
        <Link href="/apartments" className="btn btn-solid">
          Choose an apartment
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="t-ui border-b border-ash-12 pb-4">{list.length} saved</p>
      <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((a) => (
          <li key={a.id}>
            <ApartmentCard a={a} />
          </li>
        ))}
      </ul>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { Apartment } from "@/lib/apartments";
import { pricePerM2, titleOf } from "@/lib/apartments";
import { money } from "@/lib/format";
import { FavoriteButton } from "./FavoriteButton";
import { CompareButton } from "./CompareButton";

export function ApartmentCard({ a, priority }: { a: Apartment; priority?: boolean }) {
  const shown = a.advantages.slice(0, 2);
  const more = a.advantages.length - shown.length;
  return (
    <article className="group relative flex flex-col">
      <div className="relative flex aspect-[452/429] items-center justify-center overflow-hidden rounded-sm bg-surface">
        <Image
          src={a.layout.image}
          alt={`Floor plan: ${titleOf(a)}`}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 90vw"
          loading={priority ? "eager" : "lazy"}
          className="img-zoom h-[74%] w-[78%] object-contain"
        />
        <FavoriteButton id={a.id} className="absolute right-3 top-3 z-10 h-9 w-9" />
        <CompareButton id={a.id} label={false} className="absolute left-3 top-3 z-10 h-9 w-9 opacity-0 transition-opacity group-hover:opacity-100 aria-pressed:opacity-100 focus-visible:opacity-100 max-xl:opacity-100" />
      </div>

      <h3 className="mt-4 text-[16px] leading-tight tracking-[-0.02em] xl:mt-5 xl:text-[18px]">
        <Link href={`/apartments/${a.id}`} className="after:absolute after:inset-0 after:content-['']">
          {titleOf(a)}
        </Link>
      </h3>

      <ul className="mt-3 flex flex-wrap gap-1.5">
        {shown.map((adv) => (
          <li key={adv} className="chip">
            {adv}
          </li>
        ))}
        {more > 0 && <li className="chip">+{more}</li>}
      </ul>

      <dl className="mt-5 grid grid-cols-3 gap-2 border-b border-ash-12 pb-4">
        {[
          ["Floor:", `${a.floor}/${a.floors}`],
          ["Apart num:", String(a.id)],
          ["Keys to:", a.keys],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="t-label">{k}</dt>
            <dd className="t-ui mt-2 normal-case">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-baseline gap-2">
        <p className="t-price">{money(a.price)}</p>
        {a.oldPrice && <p className="text-[12px] text-ash-40 line-through">{money(a.oldPrice)}</p>}
      </div>
      <p className="mt-1 text-[11px] text-ash-50 xl:text-[12px]">or {money(pricePerM2(a))} for m²</p>
    </article>
  );
}

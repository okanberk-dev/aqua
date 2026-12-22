import Image from "next/image";
import Link from "next/link";
import genplan from "@/assets/photos/genplan.jpg";
import { HOUSES, byHouse } from "@/lib/apartments";
import { cx, plural } from "@/lib/format";
import { site } from "@/lib/site";

/** The neighbourhood from above. Every label opens the page of its house. */
export function SitePlan({ current, preload, className }: { current?: string; preload?: boolean; className?: string }) {
  return (
    <div className={cx("overflow-hidden", className)}>
      {/* phones cut the empty edges off, so the houses and their numbers get larger */}
      <div className="relative max-md:-ml-[14%] max-md:w-[128%]">
        <Image
          src={genplan}
          alt={`${site.name} from above: six houses around a sports ground, lawns and playgrounds, without roads between them`}
          sizes="(min-width: 768px) 100vw, 128vw"
          placeholder="blur"
          preload={preload}
          className="h-auto w-full"
        />
        {HOUSES.map((h) => (
          <Link
            key={h.id}
            href={`/houses/${h.id}`}
            aria-current={h.id === current ? "page" : undefined}
            aria-label={`House ${h.id}, ${plural(byHouse(h.id).length, "home")} for sale`}
            className={cx(
              "absolute flex h-9 min-w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-full px-2 text-[16px] font-semibold leading-none shadow-float transition-colors duration-150 md:h-11 md:px-4",
              h.id === current ? "bg-lamp" : "bg-white hover:bg-mist",
            )}
            style={{ left: `${h.pin.x}%`, top: `${h.pin.y}%` }}
          >
            <span className="md:hidden">{h.id}</span>
            <span className="max-md:hidden">House {h.id}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** What the courtyard is like. */
export const COURTYARD = [
  { title: "Cars stay underground", text: "The car parks are under the houses, and you reach them by lift. Above them are lawns, a sports ground and playgrounds." },
  { title: "Shops are downstairs", text: "A café, a bakery, a pharmacy and a grocery shop on the ground floors, without crossing a road." },
  { title: "No steps on the way", text: "Entrances are at ground level and lifts go down to the car park, so a pram or a wheelchair gets everywhere." },
  { title: "Lit after dark", text: "Paths, playgrounds and entrances are lit, and the concierge is there day and night." },
];

export function TextColumns({ items, className, as: Title = "h3" }: { items: { title: string; text: string }[]; className?: string; as?: "h2" | "h3" }) {
  return (
    <ul className={cx("grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((x) => (
        <li key={x.title}>
          <Title className="t-h3">{x.title}</Title>
          <p className="mt-2 max-w-[40ch]">{x.text}</p>
        </li>
      ))}
    </ul>
  );
}

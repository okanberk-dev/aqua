import Link from "next/link";
import { FINISH, pricePerM2, typeOf, type Apartment } from "@/lib/apartments";
import { money, num } from "@/lib/format";

/**
 * Homes as a price list. On phones the less important columns fold into a second line.
 * `hide` drops a column that is the same for the whole list.
 */
export function HomesTable({ homes, caption, hide = [] }: { homes: Apartment[]; caption: string; hide?: ("type" | "house" | "keys")[] }) {
  const show = (c: "type" | "house" | "keys") => !hide.includes(c);
  return (
    <table className="table">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Home</th>
          {show("type") && (
            <th scope="col" className="max-md:hidden">
              Type
            </th>
          )}
          <th scope="col" className="n max-md:hidden">
            Area, m²
          </th>
          {show("house") && (
            <th scope="col" className="n max-md:hidden">
              House
            </th>
          )}
          <th scope="col" className="n max-md:hidden">
            Floor
          </th>
          <th scope="col" className="max-lg:hidden lg:!pl-6">
            Finish
          </th>
          {show("keys") && (
            <th scope="col" className="max-md:hidden">
              Keys
            </th>
          )}
          <th scope="col" className="n max-md:hidden">
            Per m²
          </th>
          <th scope="col" className="n">
            Price
          </th>
        </tr>
      </thead>
      <tbody>
        {homes.map((a) => (
          <tr key={a.id} className="relative hover:bg-mist">
            <th scope="row">
              <Link href={`/apartments/${a.id}`} prefetch={false} className="link t-fig after:absolute after:inset-0 after:content-['']">
                {a.id}
              </Link>
              <span className="mt-1 block text-[16px] font-normal leading-snug md:hidden">
                {show("type") && `${typeOf(a)}, `}
                {a.area} m²
                <span className="block text-lake-soft">
                  {show("house") ? `House ${a.house}, floor ` : "Floor "}
                  {a.floor}
                  {show("keys") && `, ${a.keys}`}
                </span>
              </span>
            </th>
            {show("type") && <td className="max-md:hidden">{typeOf(a)}</td>}
            <td className="n max-md:hidden">{a.area.toFixed(1)}</td>
            {show("house") && <td className="n max-md:hidden">{a.house}</td>}
            <td className="n max-md:hidden">{a.floor}</td>
            <td className="max-lg:hidden lg:!pl-6">{FINISH[a.finish].name}</td>
            {show("keys") && <td className="whitespace-nowrap max-md:hidden">{a.keys}</td>}
            <td className="n max-md:hidden">£{num(pricePerM2(a))}</td>
            <td className="n text-[18px]">
              {money(a.price)}
              <span className="t-small mt-1 block font-sans font-normal text-lake-soft md:hidden">£{num(pricePerM2(a))} per m²</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

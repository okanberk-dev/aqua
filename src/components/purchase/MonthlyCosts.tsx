import Link from "next/link";
import { ROOM_TYPES, byRooms, mortgageFrom, statsOf } from "@/lib/apartments";
import { money } from "@/lib/format";

/** What the cheapest home of each type costs a month: 15% deposit, 3% a year, 30 years. */
export function MonthlyCosts() {
  return (
    <table className="table">
      <caption className="t-small mb-4 text-left text-lake-soft">Lowest price of each type, with a 15% deposit and a 30-year mortgage at 3% a year.</caption>
      <thead>
        <tr>
          <th scope="col">Type</th>
          <th scope="col" className="n max-sm:hidden">
            Price
          </th>
          <th scope="col" className="n">
            Deposit
          </th>
          <th scope="col" className="n">
            A month
          </th>
        </tr>
      </thead>
      <tbody>
        {ROOM_TYPES.map((t) => {
          const price = statsOf(byRooms(t.rooms)).minPrice;
          return (
            <tr key={t.slug}>
              <th scope="row">
                <Link href={`/floor-plans/${t.slug}`} className="link">
                  {t.name}
                </Link>
                <span className="t-small mt-1 block font-normal text-lake-soft sm:hidden">{money(price)}</span>
              </th>
              <td className="n max-sm:hidden">{money(price)}</td>
              <td className="n">{money(price * 0.15)}</td>
              <td className="n text-[20px]">{money(mortgageFrom(price))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

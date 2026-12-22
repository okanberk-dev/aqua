import { APARTMENTS, FINISH, pricePerM2, typeOf } from "@/lib/apartments";
import { abs } from "@/lib/seo";
import { site } from "@/lib/site";

const COLUMNS = ["Home", "Type", "Bedrooms", "Area m2", "House", "Floor", "Floors in house", "Finish", "Ceiling m", "Keys", "Price GBP", "Price per m2 GBP", "Page", "Updated"];
const cell = (v: string | number) => (typeof v === "string" && /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : String(v));

/** The price list as a file: for spreadsheets, and the `distribution` of the dataset on /prices. */
export function GET() {
  const rows = [...APARTMENTS]
    .sort((a, b) => a.rooms - b.rooms || a.price - b.price)
    .map((a) => [a.id, typeOf(a), Math.max(0, a.rooms - 1), a.area, a.house, a.floor, a.floors, FINISH[a.finish].name, a.ceiling, a.keys, a.price, pricePerM2(a), abs(`/apartments/${a.id}`), site.updatedAt]);
  return new Response([COLUMNS, ...rows].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="aqua-price-list.csv"' },
  });
}

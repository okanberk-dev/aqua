import { TRAVEL } from "@/lib/content/location";

const LONGEST = Math.max(...TRAVEL.map((t) => t.min));

/** Minutes to the city centre by each way of travelling. */
export function TravelBars({ notes = true }: { notes?: boolean }) {
  return (
    <ul className="flex flex-col gap-6">
      {TRAVEL.map((t) => (
        <li key={t.mode}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-semibold">{t.mode}</span>
            <span className="t-fig text-[20px]">{t.min} min</span>
          </div>
          <div aria-hidden className="mt-2 h-3 rounded-r-[4px] bg-lake" style={{ width: `${(t.min / LONGEST) * 100}%` }} />
          {notes && <p className="mt-2 text-lake-soft">{t.text}</p>}
        </li>
      ))}
    </ul>
  );
}

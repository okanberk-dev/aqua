"use client";

import { useId, useMemo, useState } from "react";
import { useLead } from "@/components/forms/LeadProvider";
import { APARTMENTS } from "@/lib/apartments";
import { BANKS, PROGRAMMES, type Programme } from "@/lib/content/purchase";
import { cx, money, monthlyPayment, num, plural } from "@/lib/format";

const median = APARTMENTS.map((a) => a.price).sort((a, b) => a - b)[Math.floor(APARTMENTS.length / 2)];
const START = Math.round(median / 1000) * 1000;
const PRICE = { min: 50_000, max: 500_000 };
const digits = (s: string) => Number(s.replace(/\D/g, "")) || 0;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Monthly payment at each partner bank. `price` fills in the price of a home. */
export function Calculator({ price = START }: { price?: number }) {
  const id = useId();
  const open = useLead();
  const [programme, setProgramme] = useState<Programme>("family");
  const [cost, setCost] = useState(price);
  const [down, setDown] = useState(Math.round((price * 0.3) / 100) * 100);
  const [years, setYears] = useState(20);

  const share = cost ? (down / cost) * 100 : 0;
  const loan = Math.max(0, cost - down);
  const offers = useMemo(
    () =>
      BANKS.map((b) => {
        const term = Math.min(years, b.years);
        const ok = share >= b.down;
        return { ...b, term, ok, interest: b.rate[programme], pay: ok ? monthlyPayment(loan, b.rate[programme], term) : 0 };
      }).sort((x, y) => Number(y.ok) - Number(x.ok) || x.pay - y.pay),
    [programme, years, loan, share],
  );
  const best = offers[0];

  const changeCost = (v: number) => {
    const next = clamp(v, 0, 9_999_999);
    // keep the share of the deposit, so the slider under it does not jump
    setDown(Math.round((next * share) / 100));
    setCost(next);
  };

  return (
    <div id="calculator" className="grid scroll-mt-28 gap-x-12 gap-y-12 lg:grid-cols-12">
      <div className="flex flex-col gap-7 lg:col-span-5">
        <div>
          <label htmlFor={`${id}-programme`} className="label">
            Programme
          </label>
          <select id={`${id}-programme`} className="field" value={programme} onChange={(e) => setProgramme(e.target.value as Programme)}>
            {PROGRAMMES.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-price`} className="label">
            Price of the home, £
          </label>
          <input id={`${id}-price`} className="field" inputMode="numeric" autoComplete="off" value={num(cost)} onChange={(e) => changeCost(digits(e.target.value))} />
          <Slider min={PRICE.min} max={PRICE.max} step={1000} value={cost} onChange={changeCost} label="Price of the home" text={money(cost)} />
        </div>
        <div>
          <div className="grid grid-cols-[1fr_96px] gap-2">
            <div>
              <label htmlFor={`${id}-deposit`} className="label">
                Deposit, £
              </label>
              <input id={`${id}-deposit`} className="field" inputMode="numeric" autoComplete="off" value={num(down)} onChange={(e) => setDown(clamp(digits(e.target.value), 0, cost))} />
            </div>
            <div>
              <label htmlFor={`${id}-share`} className="label">
                or, %
              </label>
              <input id={`${id}-share`} className="field" inputMode="numeric" autoComplete="off" value={String(Math.round(share))} onChange={(e) => setDown(Math.round((cost * clamp(digits(e.target.value), 0, 100)) / 100))} />
            </div>
          </div>
          <Slider min={0} max={90} step={1} value={share} onChange={(v) => setDown(Math.round((cost * v) / 100))} label="Deposit" text={`${Math.round(share)}%`} />
        </div>
        <div>
          <label htmlFor={`${id}-years`} className="label">
            Years to repay
          </label>
          <input id={`${id}-years`} className="field" inputMode="numeric" autoComplete="off" value={String(years)} onChange={(e) => setYears(clamp(digits(e.target.value), 1, 30))} />
          <Slider min={1} max={30} step={1} value={years} onChange={setYears} label="Years to repay" text={plural(years, "year")} />
        </div>
      </div>

      <div className="lg:col-span-7 xl:col-span-6 xl:col-start-7">
        <div aria-live="polite">
          {best.ok ? (
            <>
              <p className="t-h1">{money(best.pay)} a month</p>
              <p className="t-lead mt-3 max-w-[52ch]">
                with {best.name} at {best.interest}% a year for {plural(best.term, "year")}. You borrow {money(loan)} and pay back {money(best.pay * best.term * 12)} in total.
              </p>
            </>
          ) : (
            <>
              <p className="t-h2 max-w-[20ch]">The deposit is too small for a mortgage</p>
              <p className="t-lead mt-3 max-w-[52ch]">Partner banks ask for at least 15% of the price, which is {money(cost * 0.15)} for this home. The home you own now can count towards it with the trade-in.</p>
            </>
          )}
        </div>
        <table className="table mt-8">
          <caption className="sr-only">Offers of the partner banks, lowest payment first</caption>
          <thead>
            <tr>
              <th scope="col">Bank</th>
              <th scope="col" className="n">
                Rate
              </th>
              <th scope="col" className="n max-sm:hidden">
                Longest term
              </th>
              <th scope="col" className="n max-sm:hidden">
                Smallest deposit
              </th>
              <th scope="col" className="n">
                A month
              </th>
            </tr>
          </thead>
          <tbody>
            {offers.map((b) => (
              <tr key={b.name} className={cx(!b.ok && "text-lake-soft")}>
                <th scope="row">{b.name}</th>
                <td className="n">{b.interest.toFixed(1)}%</td>
                <td className="n max-sm:hidden">{b.years} years</td>
                <td className="n max-sm:hidden">{b.down}%</td>
                <td className="n">{b.ok ? money(b.pay) : <span className="font-sans text-[16px] font-normal">needs {b.down}% deposit</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 flex flex-col items-start gap-5">
          <button type="button" className="btn btn-solid" onClick={() => open("request", `${money(loan)} for ${plural(years, "year")}, home at ${money(cost)}`)}>
            Get mortgage offers
          </button>
          <p className="t-small max-w-[60ch] text-lake-soft">This is an estimate, not an offer. The bank sets the final rate and payment after it has checked your documents.</p>
        </div>
      </div>
    </div>
  );
}

function Slider({ min, max, step, value, onChange, label, text }: { min: number; max: number; step: number; value: number; onChange: (v: number) => void; label: string; text: string }) {
  const v = clamp(value, min, max);
  return (
    <input
      type="range"
      className="range"
      min={min}
      max={max}
      step={step}
      value={v}
      aria-label={`${label}, slider`}
      aria-valuetext={text}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{ ["--fill" as string]: `${((v - min) / (max - min)) * 100}%` }}
    />
  );
}

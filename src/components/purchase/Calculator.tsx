"use client";

import { useId, useMemo, useState } from "react";
import { APARTMENTS } from "@/lib/apartments";
import { cx, money, monthlyPayment, num } from "@/lib/format";
import { IconQuestion } from "@/components/ui/Icons";
import { useLead } from "@/components/forms/LeadProvider";

const PROGRAMS = [
  { key: "family", label: "For families with children" },
  { key: "standard", label: "Standard" },
  { key: "it", label: "For IT specialists" },
  { key: "newbuild", label: "New building" },
] as const;
type Program = (typeof PROGRAMS)[number]["key"];

/** Fictional partner banks – replace with real offers. */
const BANKS: { name: string; color: string; mark: string; rate: Record<Program, number>; years: number; down: number }[] = [
  { name: "Northbank", color: "#1f5a3a", mark: "N", rate: { family: 3, standard: 8.9, it: 5, newbuild: 6.4 }, years: 30, down: 15 },
  { name: "United Savings", color: "#c8323c", mark: "U", rate: { family: 3.1, standard: 8.5, it: 5.2, newbuild: 6.2 }, years: 30, down: 15 },
  { name: "Green Trust", color: "#2fa35f", mark: "G", rate: { family: 3.2, standard: 8.7, it: 4.9, newbuild: 6.6 }, years: 30, down: 20 },
  { name: "City Capital", color: "#3b5bd9", mark: "C", rate: { family: 3.4, standard: 9.1, it: 5.4, newbuild: 6.9 }, years: 25, down: 15 },
  { name: "Harbor Bank", color: "#0e7c86", mark: "H", rate: { family: 3.5, standard: 9.4, it: 5.6, newbuild: 7.1 }, years: 30, down: 20 },
  { name: "Meridian", color: "#e08a1e", mark: "M", rate: { family: 3.6, standard: 8.8, it: 5.8, newbuild: 7.3 }, years: 20, down: 10 },
  { name: "First Mutual", color: "#5b3fa8", mark: "F", rate: { family: 3.8, standard: 9.6, it: 6, newbuild: 7.5 }, years: 30, down: 15 },
  { name: "Lakeside Bank", color: "#3c8fd1", mark: "L", rate: { family: 3.9, standard: 9.9, it: 6.2, newbuild: 7.8 }, years: 25, down: 10 },
];

const median = APARTMENTS.map((a) => a.price).sort((a, b) => a - b)[Math.floor(APARTMENTS.length / 2)];
const digits = (s: string) => Number(s.replace(/\D/g, "")) || 0;

export function Calculator() {
  const id = useId();
  const open = useLead();
  const [program, setProgram] = useState<Program>("family");
  const [cost, setCost] = useState(Math.round(median / 1000) * 1000);
  const [down, setDown] = useState(Math.round((median * 0.3) / 1000) * 1000);
  const [years, setYears] = useState(20);
  const [all, setAll] = useState(false);

  const downPct = cost ? Math.round((down / cost) * 100) : 0;
  const loan = Math.max(0, cost - down);

  const offers = useMemo(
    () =>
      BANKS.map((b) => {
        const term = Math.min(years, b.years);
        const ok = downPct >= b.down;
        return { ...b, r: b.rate[program], term, ok, pay: ok ? monthlyPayment(loan, b.rate[program], term) : 0 };
      }).sort((x, y) => Number(y.ok) - Number(x.ok) || x.pay - y.pay),
    [program, years, loan, downPct],
  );
  const visible = all ? offers : offers.slice(0, 4);

  return (
    <div id="calculator" className="grid-12 scroll-mt-28 gap-y-12">
      {/* parameters */}
      <div className="col-span-4 md:col-span-6 xl:col-span-4">
        <p className="border-b border-ash-12 pb-4 text-[12px] xl:text-[13px]">Lending parameters</p>

        <div className="mt-8 flex flex-col gap-8">
          <Field label="Type of mortgage" htmlFor={`${id}-p`}>
            <select id={`${id}-p`} className="select-bare" value={program} onChange={(e) => setProgram(e.target.value as Program)}>
              {PROGRAMS.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Cost of the apartment" htmlFor={`${id}-c`}>
              <label className="u-field">
                <span className="-mr-[0.6ch]">£</span>
                <input
                  id={`${id}-c`}
                  inputMode="numeric"
                  value={num(cost)}
                  size={num(cost).length}
                  onChange={(e) => {
                    const v = Math.min(9_999_999, digits(e.target.value));
                    setCost(v);
                    setDown((d) => Math.min(d, v));
                  }}
                />
              </label>
              <Slider min={50_000} max={800_000} step={1_000} value={cost} onChange={(v) => { setCost(v); setDown((d) => Math.min(d, v)); }} label="Cost of the apartment" />
            </Field>
            <Field label="First installment" htmlFor={`${id}-d`}>
              <div className="flex items-baseline gap-2">
                <label className="u-field">
                  <span className="-mr-[0.6ch]">£</span>
                  <input
                    id={`${id}-d`}
                    inputMode="numeric"
                    value={num(down)}
                    size={num(down).length}
                    onChange={(e) => setDown(Math.min(cost, digits(e.target.value)))}
                  />
                </label>
                <span className="text-ash-25">/</span>
                <label className="u-field !border-ash-40 text-ash-40">
                  <input
                    inputMode="numeric"
                    aria-label="First installment, percent"
                    value={String(downPct)}
                    size={String(downPct).length}
                    onChange={(e) => setDown(Math.round((cost * Math.min(100, digits(e.target.value))) / 100))}
                  />
                  <span className="-ml-[0.6ch]">%</span>
                </label>
              </div>
              <Slider min={0} max={90} step={1} value={downPct} onChange={(v) => setDown(Math.round((cost * v) / 100))} label="First installment, percent" />
            </Field>
          </div>

          <Field label="Duration, years" htmlFor={`${id}-y`}>
            <label className="u-field">
              <input id={`${id}-y`} inputMode="numeric" value={String(years)} size={2} onChange={(e) => setYears(Math.max(1, Math.min(30, digits(e.target.value))))} />
            </label>
            <Slider min={1} max={30} step={1} value={years} onChange={setYears} label="Duration, years" />
          </Field>
        </div>

        <div className="mt-10 flex items-baseline justify-between border-t border-ash-12 pt-6">
          <span className="t-label">Loan amount</span>
          <span className="t-price !text-[clamp(24px,1.8vw,34px)]">{money(loan)}</span>
        </div>
        <button type="button" onClick={() => open("request", `Mortgage: ${money(loan)} for ${years} years`)} className="btn btn-solid btn-lg mt-6 w-full !h-14">
          Leave a request
        </button>
        <p className="mt-4 text-[10px] leading-snug text-ash-40 xl:text-[11px]">
          The calculation provided is preliminary. The final calculation of the loan amount and the monthly payment
          amount are made by the bank after providing a full set of documents and assessing the client’s solvency. It is
          not a public offer.
        </p>
      </div>

      {/* offers */}
      <div className="col-span-4 md:col-span-12 xl:col-span-8 xl:col-start-5 xl:pl-[6%]">
        <p className="border-b border-ash-12 pb-4 text-[12px] xl:text-[13px]">Bank offers</p>
        <ul>
          {visible.map((b) => (
            <li key={b.name} className={cx("grid grid-cols-2 items-center gap-x-4 gap-y-5 border-b border-ash-12 py-6 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_auto] md:border-0 md:py-5", !b.ok && "opacity-50")}>
              <div className="col-span-2 flex items-center gap-3 md:col-span-1">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] text-white xl:h-12 xl:w-12" style={{ background: b.color }} aria-hidden>
                  {b.mark}
                </span>
                <span className="t-ui">{b.name}</span>
              </div>
              <Cell k="% bid" v={`from ${b.r.toFixed(1)}%`} />
              <Cell k="Loan term" v={`up to ${b.years} years`} />
              <Cell k="Initial payment" v={`from ${b.down}%`} />
              <Cell k="Payment per month" v={b.ok ? money(b.pay) : "—"} strong />
              <span className="hidden text-ash-25 md:block" title={b.ok ? `Term used in the calculation: ${b.term} years` : `This bank needs a down payment from ${b.down}%`}>
                <IconQuestion size={16} />
              </span>
            </li>
          ))}
        </ul>
        {offers.length > 4 && (
          <button type="button" onClick={() => setAll((x) => !x)} className="t-ui mt-4 flex w-full items-center gap-2 border-b border-ash-12 pb-4 hover:opacity-60">
            {all ? "Show less" : `Show ${offers.length - 4} more offers`}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden className={all ? "rotate-180" : ""}>
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <label htmlFor={htmlFor} className="t-label">
        {label}
      </label>
      {children}
    </div>
  );
}

function Cell({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div>
      <p className="text-[11px] text-ash-40 xl:text-[12px]">{k}</p>
      <p className={cx("mt-3 text-[12px] uppercase xl:text-[13px]", strong && "text-ink")}>{v}</p>
    </div>
  );
}

function Slider({ min, max, step, value, onChange, label }: { min: number; max: number; step: number; value: number; onChange: (v: number) => void; label: string }) {
  const pct = ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={Math.min(max, Math.max(min, value))}
      aria-label={label}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-[2px] w-full max-w-[220px] cursor-pointer appearance-none rounded-full accent-ink [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink"
      style={{ background: `linear-gradient(90deg, var(--color-ink) ${pct}%, var(--color-ash-12) ${pct}%)` }}
    />
  );
}

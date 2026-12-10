const gbp = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

export const money = (n: number) => `£${gbp.format(Math.round(n))}`;
export const num = (n: number) => gbp.format(Math.round(n));
export const area = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)} m²`;

/** Annuity payment per month. rate = yearly % (e.g. 3.5), years = term. */
export function monthlyPayment(principal: number, rate: number, years: number) {
  const n = Math.max(1, Math.round(years * 12));
  const r = rate / 100 / 12;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

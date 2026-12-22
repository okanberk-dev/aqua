const gbp = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export const money = (n: number) => `£${gbp.format(Math.round(n))}`;
export const num = (n: number) => gbp.format(Math.round(n));
export const area = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)}\u00a0m²`;
export const sqft = (m2: number) => `${gbp.format(Math.round(m2 * 10.7639))}\u00a0sq\u00a0ft`;
/** no-break spaces are for the page; metadata and text files get plain ones */
export const plain = (s: string) => s.replace(/\u00a0/g, " ");
/** "10 December 2026" from an ISO date */
export const date = (iso: string) => day.format(new Date(`${iso}T12:00:00Z`));
/** "underground" → "Underground", for values that stand on their own in a table or a list of facts */
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const plural = (n: number, one: string, many = `${one}s`) => `${gbp.format(n)} ${n === 1 ? one : many}`;

/** Annuity payment per month. rate = yearly % (e.g. 3.5), years = term. */
export function monthlyPayment(principal: number, rate: number, years: number) {
  const n = Math.max(1, Math.round(years * 12));
  const r = rate / 100 / 12;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

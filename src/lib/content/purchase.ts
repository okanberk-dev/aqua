import { APARTMENTS, HOUSES, minPrice, monthsToKeys, mortgageFrom } from "@/lib/apartments";
import { money, monthlyPayment } from "@/lib/format";
import { site } from "@/lib/site";

export type QA = { q: string; a: string };

export type Method = {
  slug: "mortgage" | "installment" | "trade-in" | "full-payment" | "remote-purchase";
  /** name in menus and tables */
  name: string;
  /** the headline number or condition */
  accent: string;
  /** one line for lists */
  sub: string;
  /** h1 */
  title: string;
  /** <title>, up to 43 characters: the site name is added */
  metaTitle: string;
  /** meta description, 110–160 characters */
  description: string;
  /** the direct answer, 40–70 words */
  summary: string;
  facts: [string, string][];
  steps: { title: string; text: string }[];
  /** when this is the right choice, and when it is not */
  goodFor: string[];
  notFor: string[];
  conditions: string[];
  faq: QA[];
};

const installmentFirst = Math.round(minPrice * 0.2);
/** for the lowest-priced home, until its keys */
const installmentMonths = monthsToKeys(APARTMENTS.find((a) => a.price === minPrice)!.keys);
const installmentMonthly = monthlyPayment(minPrice * 0.8, 0, installmentMonths / 12);

export const METHODS: Method[] = [
  {
    slug: "mortgage",
    name: "Mortgage",
    accent: "from 3% a year",
    sub: "Pay 15% now and the rest to a bank over up to 30 years",
    title: "Buying with a mortgage",
    metaTitle: "Mortgage from 3% a year for a new flat",
    description: "Buy a new flat in Larkmere with a mortgage from 3% a year: 15% deposit, up to 30 years, eight partner banks, one application. With a payment calculator.",
    summary: `You can buy any home in ${site.name} with a mortgage from one of eight partner banks. Rates start at 3% a year on the family programme, the deposit is at least 15% of the price and the term is up to 30 years. For the lowest-priced home, at ${money(minPrice)}, that comes to about ${money(mortgageFrom(minPrice))} a month.`,
    facts: [
      ["Rate", "from 3% a year"],
      ["Deposit", "at least 15%"],
      ["Term", "up to 30 years"],
      ["Partner banks", "8"],
      ["Bank’s answer", "in 1 to 3 working days"],
    ],
    steps: [
      { title: "Choose a home", text: "Pick one from the list and reserve it. The reservation is free and lasts 3 days." },
      { title: "Send one application", text: "Our mortgage team sends it to all eight banks, and you get the offers side by side." },
      { title: "Sign on one day", text: "The purchase agreement and the loan agreement are signed together, at the city office or online." },
      { title: "Collect the keys", text: "We register the purchase. You get the keys when your house is finished." },
    ],
    goodFor: ["You want to keep most of your savings", "You need more than two years to pay", "You have children: the family programme has the lowest rate"],
    notFor: ["You can pay everything before the keys: the instalment plan has no interest", "You have less than 15% saved and no home to trade in"],
    conditions: [
      "The rate depends on the programme: families with children, IT specialists, new buildings or standard terms.",
      "The bank makes the final decision after checking your income documents.",
      "You can repay early without a penalty.",
    ],
    faq: [
      { q: "Can I get a mortgage without a deposit?", a: "No. Partner banks ask for at least 15% of the price. The value of your current home can count towards it if you use the trade-in." },
      { q: "How long does the bank take to answer?", a: "Usually 1 to 3 working days after it has a full set of documents." },
      { q: "Does the home cost more if I use a mortgage?", a: "No. The list price is the same whichever way you pay. The only difference is that paying the whole price at once earns a discount of up to 7%." },
      { q: "Can I repay the mortgage early?", a: "Yes, in part or in full, without a penalty." },
    ],
  },
  {
    slug: "installment",
    name: "Instalment plan",
    accent: "0% interest",
    sub: "Pay 20% now and the rest in equal parts until the keys",
    title: "Paying in instalments, without interest",
    metaTitle: "Interest-free instalments until the keys",
    description: "Pay 20% of the price now and the rest in equal monthly parts until your house is finished. No interest and no bank. How it works, with an example.",
    summary: `With the instalment plan you pay at least 20% of the price when you sign and the rest in equal monthly parts until your house is finished. There is no interest and no bank involved. For the lowest-priced home that is a first payment of ${money(installmentFirst)} and about ${money(installmentMonthly)} a month over ${installmentMonths} months.`,
    facts: [
      ["Interest", "0%"],
      ["First payment", "at least 20%"],
      ["Term", "until your house is finished, up to 24 months"],
      ["Bank", "not needed"],
    ],
    steps: [
      { title: "Reserve a home", text: "Free of charge for 3 days, while you decide." },
      { title: "Agree the dates", text: "Pay monthly or quarterly. The dates are fixed in the contract." },
      { title: "Make the first payment", text: "At least 20% of the price, on the day you sign." },
      { title: "Finish before the keys", text: "The last payment is due before the handover." },
    ],
    goodFor: ["You can pay the full price within two years", "You are waiting for money from a sale or a bonus", "You would rather not deal with a bank"],
    notFor: [`Houses 1 and 2: their keys are due in ${HOUSES[0].keys}, so there is little time left to spread payments`, "You need a term longer than 24 months"],
    conditions: [
      "The price is fixed on the day you sign.",
      "You can pay the rest early at any time.",
      "You can switch the remaining amount to a mortgage before the keys.",
    ],
    faq: [
      { q: "Do I pay more in total than the list price?", a: "No. The plan has no interest and no fee, so the payments add up to exactly the price of the home." },
      { q: "What happens if I miss a payment?", a: "Call the office. We move the date once without a penalty; what happens after that is written in the contract." },
      { q: "Can I combine instalments with a mortgage?", a: "Yes. You can take a mortgage for whatever is left before the handover." },
    ],
  },
  {
    slug: "trade-in",
    name: "Trade-in",
    accent: "about 30 days",
    sub: "Your current home becomes the first payment",
    title: "Trading in your current home",
    metaTitle: "Trade in your home for a new flat",
    description: "Use the home you own now to pay for a new one by Blue Lake. Free valuation within 2 days, sold in about 30 days, and the new price is fixed meanwhile.",
    summary: `Trade-in lets you use the home you own now to pay for a new one in ${site.name}. We value it within 2 days, find a buyer in about 30 days and hold the price of the new home while yours is being sold. If there is a difference, you can cover it with a mortgage.`,
    facts: [
      ["Valuation", "free, within 2 days"],
      ["Sale", "about 30 days"],
      ["Price of the new home", "fixed while you sell"],
      ["Moving out", "when the new home is ready"],
    ],
    steps: [
      { title: "Get a valuation", text: "An agent visits your home and names a market price within 2 days." },
      { title: "Choose the new home", text: "We hold it at today’s price for as long as the sale takes." },
      { title: "We sell yours", text: "Photos, viewings and negotiations are our job." },
      { title: "One deal", text: "The money goes straight towards the new home. Any difference can go on a mortgage." },
    ],
    goodFor: ["You have to sell before you can buy", "You do not want to move twice", "You want someone else to handle the viewings"],
    notFor: ["Your home is outside the region", "You are not in a hurry and prefer to sell it yourself"],
    conditions: ["Works for flats and houses in the region.", "If the sale takes longer than agreed, we extend the reservation free of charge."],
    faq: [
      { q: "Do I have to move out before the sale?", a: "No. You can stay in your current home until you get the keys to the new one." },
      { q: "What if my home sells for less than expected?", a: "You decide: accept the offer, wait for a better one, or cover the difference with a mortgage." },
    ],
  },
  {
    slug: "full-payment",
    name: "Paying in full",
    accent: "up to 7% off",
    sub: "Pay the whole price at once and get a discount",
    title: "Paying the whole price at once",
    metaTitle: "Pay in full and save up to 7%",
    description: "Pay the whole price at once and save up to 7%. Which houses get the full discount, how the escrow account works, and an example in pounds.",
    summary: `If you pay the full price at once you get up to 7% off. The size of the discount depends on the house: the full 7% applies in stage 3 (Houses 5 and 6), and it is smaller in Houses 1 to 4. The money goes into an escrow account at a partner bank until your house is handed over.`,
    facts: [
      ["Discount", "up to 7%, depending on the house"],
      ["Price", "fixed on the day you pay"],
      ["Payment", "bank transfer to escrow"],
    ],
    steps: [
      { title: "Choose a home", text: "Ask us for the discount in that house." },
      { title: "Sign and pay", text: "The full amount goes into the escrow account in one transfer." },
      { title: "Collect the keys", text: "The bank releases the money to us only after the handover." },
    ],
    goodFor: ["You have the full amount ready", "You are buying in Houses 5 or 6, where the discount is highest"],
    notFor: ["You would need to borrow part of it: the discount applies only to a single payment"],
    conditions: ["The discount cannot be combined with other offers."],
    faq: [
      { q: "Which homes get the full 7% discount?", a: "Homes in stage 3, which means Houses 5 and 6. In Houses 1 to 4 the discount is smaller; ask the sales office for the current figure." },
      { q: "Is my money safe if the house is not finished yet?", a: "Yes. It stays in an escrow account at a partner bank, and we receive it only after the house is finished and handed over." },
    ],
  },
  {
    slug: "remote-purchase",
    name: "Buying remotely",
    accent: "from 1 day",
    sub: "See, reserve and sign without coming to the office",
    title: "Buying without coming to the office",
    metaTitle: "Buy a flat online, without a visit",
    description: "Buy a flat by Blue Lake without visiting us: a video tour, an electronic signature and payment into escrow. The steps, how long it takes and what is safe.",
    summary: `You can buy a home in ${site.name} without visiting us. Someone from the sales team shows you the home and the show flat on a video call, you sign the agreement with an electronic signature, and the money goes into an escrow account. The whole process can take one day.`,
    facts: [
      ["Viewing", "on a video call"],
      ["Signature", "electronic"],
      ["Payment", "into an escrow account"],
      ["Time", "from 1 day"],
    ],
    steps: [
      { title: "Take a video tour", text: "We walk you through the show flat and the courtyard on a call." },
      { title: "Reserve online", text: "Use the reserve button on the home’s page, or phone us." },
      { title: "Sign electronically", text: "The agreement has the same legal force as a paper one." },
      { title: "Pay into escrow", text: "The money stays at the bank until your house is finished." },
    ],
    goodFor: ["You live in another city or country", "You have already seen the show flat and only need to sign"],
    notFor: ["You want to compare finishes: tiles and floors are easier to judge at the showroom"],
    conditions: ["Most partner banks can also approve a mortgage remotely."],
    faq: [
      { q: "Is buying remotely safe?", a: "Yes. Your payment goes into an escrow account at a partner bank, and we receive it only after the house is finished." },
      { q: "Can I use a mortgage or instalments remotely?", a: "Yes. Any way to pay can be signed online, and most partner banks approve a mortgage without a visit." },
    ],
  },
];

export const getMethod = (slug: string) => METHODS.find((m) => m.slug === slug);
/** the four ways to pay; buying remotely works with any of them */
export const WAYS_TO_PAY = METHODS.filter((m) => m.slug !== "remote-purchase");

/** the four ways side by side: what you pay first, what follows, and what it costs or saves */
export const COMPARE_WAYS: { slug: Method["slug"]; first: string; rest: string; cost: string; best: string }[] = [
  { slug: "mortgage", first: "15% of the price or more", rest: "To the bank, over up to 30 years", cost: "From 3% a year", best: "You want to keep most of your savings" },
  { slug: "installment", first: "20% of the price or more", rest: "In equal parts until the keys, up to 24 months", cost: "No interest", best: "You can pay the full price within two years" },
  { slug: "trade-in", first: "The home you own now", rest: "Any difference in cash or with a mortgage", cost: "Free valuation, sold in about 30 days", best: "You have to sell before you can buy" },
  { slug: "full-payment", first: "The whole price", rest: "Nothing", cost: "Up to 7% off, depending on the house", best: "You have the full amount ready" },
];

/* ---------- mortgage programmes and banks ---------- */

export const PROGRAMMES = [
  { key: "family", label: "Families with children" },
  { key: "it", label: "IT specialists" },
  { key: "newbuild", label: "New buildings" },
  { key: "standard", label: "Standard terms" },
] as const;
export type Programme = (typeof PROGRAMMES)[number]["key"];

/** Fictional partner banks; replace with real offers. `down` = smallest deposit in %. */
export const BANKS: { name: string; rate: Record<Programme, number>; years: number; down: number }[] = [
  { name: "Northbank", rate: { family: 3, standard: 8.9, it: 5, newbuild: 6.4 }, years: 30, down: 15 },
  { name: "United Savings", rate: { family: 3.1, standard: 8.5, it: 5.2, newbuild: 6.2 }, years: 30, down: 15 },
  { name: "Green Trust", rate: { family: 3.2, standard: 8.7, it: 4.9, newbuild: 6.6 }, years: 30, down: 20 },
  { name: "City Capital", rate: { family: 3.4, standard: 9.1, it: 5.4, newbuild: 6.9 }, years: 25, down: 15 },
  { name: "Harbor Bank", rate: { family: 3.5, standard: 9.4, it: 5.6, newbuild: 7.1 }, years: 30, down: 20 },
  { name: "Meridian", rate: { family: 3.6, standard: 8.8, it: 5.8, newbuild: 7.3 }, years: 20, down: 15 },
  { name: "First Mutual", rate: { family: 3.8, standard: 9.6, it: 6, newbuild: 7.5 }, years: 30, down: 15 },
  { name: "Lakeside Bank", rate: { family: 3.9, standard: 9.9, it: 6.2, newbuild: 7.8 }, years: 25, down: 15 },
];

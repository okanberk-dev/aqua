import type { StaticImageData } from "next/image";
import cityView from "@/assets/photos/city-view.jpg";
import construction from "@/assets/photos/construction.jpg";
import hero from "@/assets/photos/hero.jpg";
import balcony from "@/assets/photos/balcony.jpg";
import genplanHighlight from "@/assets/photos/genplan-highlight.jpg";
import { minPrice, mortgageFrom } from "@/lib/apartments";
import { money, monthlyPayment } from "@/lib/format";
import { site } from "@/lib/site";

export type QA = { q: string; a: string };

export type Method = {
  slug: "mortgage" | "installment" | "trade-in" | "remote-purchase" | "full-payment";
  name: string;
  label: string[];
  accent: string;
  sub: string;
  title: string;
  summary: string;
  image: StaticImageData;
  facts: [string, string][];
  steps: { title: string; text: string }[];
  conditions: string[];
  faq: QA[];
};

const exampleDown = Math.round((minPrice * 0.15) / 100) * 100;
const installmentMonthly = monthlyPayment(minPrice * 0.8, 0, 12);

export const METHODS: Method[] = [
  {
    slug: "mortgage",
    name: "Mortgage",
    label: ["Mortgage"],
    accent: "from 3%",
    sub: "Without increasing the price of the apartment",
    title: "Mortgage from 3% for an apartment in AQUA Residence",
    summary: `You can buy any apartment in ${site.name} with a mortgage from 8 partner banks. Rates start at 3% a year under the family programme, the down payment starts at 15% and the term is up to 30 years. For the lowest-priced apartment (${money(minPrice)}) that is about ${money(mortgageFrom(minPrice))} a month.`,
    image: cityView,
    facts: [
      ["Rate", "from 3% a year"],
      ["Down payment", "from 15%"],
      ["Term", "up to 30 years"],
      ["Partner banks", "8"],
      ["Decision", "in 1–3 days"],
    ],
    steps: [
      { title: "Choose an apartment", text: "Pick a home in the catalogue and book it for free for 3 days." },
      { title: "Apply to several banks at once", text: "Our mortgage team sends one application to all partner banks – you get the offers side by side." },
      { title: "Sign the contract", text: "The purchase agreement and the loan agreement are signed on the same day in our office or online." },
      { title: "Register and get the keys", text: "We handle the registration; you receive the keys when your house is completed." },
    ],
    conditions: [
      "Programme rates depend on the borrower’s category: families with children, IT specialists, standard terms.",
      "The bank makes the final decision after checking income documents.",
      "Early repayment is allowed without penalties.",
    ],
    faq: [
      { q: "Can I get a mortgage without a down payment?", a: "No. Partner banks require at least 15% of the price. You can use a trade-in of your current home or an installment for the down payment." },
      { q: "How long does approval take?", a: "Usually 1–3 working days after the bank receives a full set of documents." },
      { q: "Does the price change if I buy with a mortgage?", a: "No. The price of the apartment is the same for every payment method." },
    ],
  },
  {
    slug: "installment",
    name: "Installment plan",
    label: ["Installment", "plan"],
    accent: "0%",
    sub: "Pay in parts until the keys are handed over",
    title: "Interest-free installment plan until the keys are handed over",
    summary: `With the installment plan you pay at least 20% of the price when you sign, and the rest in equal monthly payments without interest until your house is completed. For the lowest-priced apartment that is a first payment of ${money(Math.round(minPrice * 0.2))} and about ${money(installmentMonthly)} a month over 12 months.`,
    image: construction,
    facts: [
      ["Interest", "0%"],
      ["First payment", "from 20%"],
      ["Term", "until completion, up to 24 months"],
      ["Bank", "not needed"],
    ],
    steps: [
      { title: "Book an apartment", text: "Free reservation for 3 days while you decide." },
      { title: "Agree the schedule", text: "Choose monthly or quarterly payments; the schedule is fixed in the contract." },
      { title: "Pay the first part", text: "At least 20% of the price on signing." },
      { title: "Pay off by completion", text: "The last payment is due before the keys are handed over." },
    ],
    conditions: [
      "The price is fixed on the day the contract is signed.",
      "You can repay the remaining amount early at any time.",
      "The installment can be combined with a mortgage for the remaining amount.",
    ],
    faq: [
      { q: "Is there any overpayment?", a: "No. The installment is interest-free; you pay exactly the price of the apartment." },
      { q: "What happens if I miss a payment?", a: "Call our office – we will move the date once without penalty. The rules are written in the contract." },
    ],
  },
  {
    slug: "trade-in",
    name: "Trade-in",
    label: ["Trade-in"],
    accent: "in 30 days",
    sub: "Your current home becomes the down payment",
    title: "Trade-in: exchange your current home for a new one in AQUA",
    summary: `Trade-in lets you use your current apartment as payment for a new one in ${site.name}. We value your home, find a buyer within about 30 days and keep the price of the new apartment fixed while your old one is being sold.`,
    image: hero,
    facts: [
      ["Valuation", "free, within 2 days"],
      ["Sale", "about 30 days"],
      ["Price of the new home", "fixed while you sell"],
      ["Moving", "you live in your old home until completion"],
    ],
    steps: [
      { title: "Free valuation", text: "An agent visits your home and gives a market price within 2 days." },
      { title: "Choose and fix the new apartment", text: "We reserve it at today’s price for the whole sale period." },
      { title: "We sell your home", text: "Photos, viewings and negotiations are on us." },
      { title: "One deal", text: "The money from the sale goes straight to the new apartment; the difference can be paid with a mortgage." },
    ],
    conditions: [
      "Works for apartments and houses in the region.",
      "If the sale takes longer than agreed, the reservation is extended free of charge.",
    ],
    faq: [
      { q: "Do I have to move out before the sale?", a: "No. You can stay in your current home until the keys to the new apartment are handed over." },
      { q: "What if my home sells for less than expected?", a: "You decide: accept the offer, wait for a better one, or cover the difference with a mortgage." },
    ],
  },
  {
    slug: "remote-purchase",
    name: "Remote purchase",
    label: ["Remote", "purchase"],
    accent: "online",
    sub: "Buy an apartment without visiting the office",
    title: "Remote purchase: buy an apartment in AQUA online",
    summary: `You can buy an apartment in ${site.name} without coming to the office. A manager shows the apartment and the show flat by video call, you sign the contract with an electronic signature and pay into a protected escrow account.`,
    image: balcony,
    facts: [
      ["Viewing", "video tour with a manager"],
      ["Signature", "electronic"],
      ["Payment", "protected escrow account"],
      ["Time", "from 1 day"],
    ],
    steps: [
      { title: "Video tour", text: "We walk you through the show flat and the courtyard on a video call." },
      { title: "Online booking", text: "Reserve the apartment from the website or by phone." },
      { title: "Electronic signature", text: "Sign the agreement online – it has the same legal force as a paper one." },
      { title: "Escrow payment", text: "Money stays in a protected bank account until the house is completed." },
    ],
    conditions: ["A mortgage can also be arranged remotely with most partner banks."],
    faq: [
      { q: "Is buying remotely safe?", a: "Yes. Payment goes to an escrow account at a partner bank, and the developer receives the money only after the house is completed." },
    ],
  },
  {
    slug: "full-payment",
    name: "Full payment",
    label: ["100%", "payment"],
    accent: "up to 7% off",
    sub: "Pay the whole price at once and save",
    title: "100% payment with a discount of up to 7%",
    summary: `If you pay the full price at once, you get a discount of up to 7% on apartments in the first and second stage of ${site.name}. The price is fixed on the day of payment.`,
    image: genplanHighlight,
    facts: [
      ["Discount", "up to 7%"],
      ["Price", "fixed on the day of payment"],
      ["Payment", "bank transfer to escrow"],
    ],
    steps: [
      { title: "Choose an apartment", text: "The discount depends on the house and the stage." },
      { title: "Sign and pay", text: "Pay the full amount into the escrow account." },
    ],
    conditions: ["The discount cannot be combined with other promotions."],
    faq: [{ q: "Which apartments have the full 7% discount?", a: "Apartments in the third stage (Houses 5 and 6). Ask a manager for the current list." }],
  },
];

export const getMethod = (slug: string) => METHODS.find((m) => m.slug === slug);

export const MORTGAGE_EXAMPLE = {
  price: minPrice,
  down: exampleDown,
  monthly: mortgageFrom(minPrice),
};

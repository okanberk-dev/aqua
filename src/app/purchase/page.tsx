import Link from "next/link";
import { FaqList } from "@/components/page/FaqList";
import { LinkList } from "@/components/page/LinkList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { Calculator } from "@/components/purchase/Calculator";
import { JsonLd } from "@/components/seo/JsonLd";
import { minPrice, mortgageFrom } from "@/lib/apartments";
import { COMPARE_WAYS, METHODS, getMethod, type QA } from "@/lib/content/purchase";
import { money } from "@/lib/format";
import { faqPage, itemList, pageGraph } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Ways to pay and mortgage calculator",
  description: `Four ways to pay for a home in ${site.name}: a mortgage from 3% a year, interest-free instalments, trade-in, or in full with up to 7% off. With a calculator.`,
  path: "/purchase",
  card: "purchase",
};
export const metadata = pageMeta(META);

const FAQ: QA[] = [
  { q: "Does the price depend on how I pay?", a: "No. The list price is the same for every way to pay. The only difference is the discount of up to 7% if you pay the whole price at once." },
  { q: "Who holds my money until the house is finished?", a: "A partner bank, in an escrow account. We receive the money only after the house is finished and handed over to you." },
  { q: "Can I combine two ways to pay?", a: "Yes. You can use the money from a trade-in as the deposit for a mortgage, or start with instalments and move the rest to a mortgage before the keys." },
  { q: "What does the reservation cost?", a: "Nothing. It holds the home and its price for 3 days while you decide or talk to a bank." },
];

export default function PurchasePage() {
  const path = crumbs({ label: "Buying" });
  return (
    <>
      <PageIntro
        path={path}
        title="Four ways to pay"
        lead={`You can take a mortgage from 3% a year, pay in instalments without interest, trade in the home you own, or pay in full and save up to 7%. The lowest-priced home costs ${money(minPrice)}, or about ${money(mortgageFrom(minPrice))} a month.`}
      />

      <section aria-labelledby="ways" className="wrap pb-16 md:pb-24 xl:pb-32">
        <h2 id="ways" className="sr-only">
          The four ways side by side
        </h2>
        <table className="table max-md:block">
          <caption className="sr-only">Ways to pay side by side</caption>
          <thead className="max-md:sr-only">
            <tr>
              <th scope="col">Way to pay</th>
              <th scope="col">What you pay first</th>
              <th scope="col">The rest</th>
              <th scope="col">Cost or saving</th>
              <th scope="col">Choose it if</th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {COMPARE_WAYS.map((w) => (
              <tr key={w.slug} className="relative hover:bg-mist max-md:grid max-md:grid-cols-[130px_1fr] max-md:border-t-[1.5px] max-md:border-lake max-md:pb-8 max-md:pt-4">
                <th scope="row" className="max-md:col-span-2 max-md:!border-0 max-md:!pb-2">
                  <Link href={`/purchase/${w.slug}`} className="t-h3 underline decoration-field decoration-[1.5px] underline-offset-[0.24em] after:absolute after:inset-0 after:content-[''] hover:decoration-lake">
                    {getMethod(w.slug)!.name}
                  </Link>
                </th>
                {(
                  [
                    ["First", w.first],
                    ["The rest", w.rest],
                    ["Cost", w.cost],
                    ["Choose it if", w.best],
                  ] as const
                ).map(([k, v]) => (
                  <td key={k} className="max-md:contents">
                    <span aria-hidden className="py-1 text-lake-soft md:hidden">
                      {k}
                    </span>
                    <span className="max-md:py-1">{v}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="calc" className="wrap border-t border-line py-16 md:py-24 xl:py-32">
        <SectionHead id="calc" title="What would a mortgage cost you?" text="Change the price, the deposit and the term. The eight partner banks reorder themselves, lowest payment first." />
        <Calculator />
      </section>

      <section aria-labelledby="escrow" className="on-dark bg-lake text-white">
        <div className="wrap grid gap-x-12 gap-y-6 py-16 md:py-24 lg:grid-cols-12">
          <h2 id="escrow" className="t-h2 lg:col-span-5">
            Your money stays at the bank until you have the keys
          </h2>
          <div className="t-lead max-w-[58ch] lg:col-span-6 lg:col-start-7">
            <p>Whichever way you pay, the money goes into an escrow account at a partner bank. We cannot touch it while we build. The bank pays us only when your house is finished and handed over.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/journal/buying-off-plan-guide" className="btn btn-lamp">
                Read how off-plan buying works
              </Link>
              <Link href="/documents" className="btn btn-line">
                See the documents
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          Before you decide
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ} open={1} />
        </div>
      </section>

      <section aria-labelledby="details" className="wrap pb-16 md:pb-24">
        <h2 id="details" className="t-h2 mb-8">
          Step by step
        </h2>
        <LinkList
          links={[
            ...METHODS.map((m) => ({ href: `/purchase/${m.slug}`, title: m.name, text: m.sub })),
            { href: "/journal/buying-off-plan-guide", title: "Buying off-plan", text: "What happens between the reservation and the keys" },
          ]}
        />
      </section>

      <VisitBand title="Get offers from eight banks at once" text="You send one application. We compare the answers with you and tell you which documents each bank needs." kind="request" button="Get mortgage offers" context="Ways to pay" />

      <JsonLd
        data={pageGraph({
          ...META,
          type: "CollectionPage",
          name: META.title,
          crumbs: path,
          main: abs("/purchase#list"),
          extra: [itemList("/purchase", "Ways to buy a home", METHODS.map((m) => ({ url: `/purchase/${m.slug}`, name: m.name }))), faqPage(FAQ, "/purchase")],
        })}
      />
    </>
  );
}

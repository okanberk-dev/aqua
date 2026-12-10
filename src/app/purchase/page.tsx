import { Programs } from "@/components/purchase/Programs";
import { Calculator } from "@/components/purchase/Calculator";
import { PurchaseWays } from "@/components/purchase/PurchaseWays";
import { QuestionsBlock } from "@/components/forms/QuestionsBlock";
import { PageIntro } from "@/components/page/PageIntro";
import { LinkGrid } from "@/components/page/LinkGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { minPrice, mortgageFrom } from "@/lib/apartments";
import { METHODS } from "@/lib/content/purchase";
import { money } from "@/lib/format";
import { itemList } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Mortgage and ways to purchase",
  description: `Buy in ${site.name} with a mortgage from 3%, a 0% installment plan, trade-in, remote purchase or 100% payment with up to 7% off. Mortgage calculator inside.`,
  path: "/purchase",
});

export default function PurchasePage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Ways to purchase" }]}
        title="Ways to purchase"
        lead={`There are five ways to buy an apartment in ${site.name}: a mortgage from 3% (from about ${money(mortgageFrom(minPrice))} a month), an interest-free installment plan until the keys, trade-in of your current home, a fully remote purchase, or 100% payment with a discount of up to 7%. The price is the same whichever way you pay.`}
      />

      <section className="wrap pb-20 md:pb-28 xl:pb-36" aria-label="Offers">
        <Programs />
      </section>

      <section className="wrap section-y !pt-0" aria-label="Mortgage calculator">
        <div className="grid-12 mb-12 gap-y-6 xl:mb-16">
          <Reveal as="h2" className="t-h1 col-span-4 md:col-span-6">
            Mortgage
            <br />
            calculator
          </Reveal>
          <Reveal as="p" delay={120} className="col-span-4 self-end text-[12px] leading-snug md:col-span-5 md:col-start-7 xl:col-span-4 xl:col-start-8 xl:text-[13px]">
            Set the price, your down payment and the term to see the monthly payment and the banks that fit. The final
            rate is confirmed by the bank after it checks your documents.
          </Reveal>
        </div>
        <Calculator />
      </section>

      <section className="wrap section-y !pt-0">
        <Reveal as="h2" className="t-h1 mb-8 border-b border-ash-12 pb-8 md:mb-10 md:pb-12">
          Other ways to
          <br />
          purchase
        </Reveal>
        <PurchaseWays />
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="Step-by-step guides">
        <LinkGrid
          cols={3}
          links={[
            ...METHODS.map((m) => ({ href: `/purchase/${m.slug}`, title: m.name, text: m.sub, meta: m.accent })),
            { href: "/journal/buying-off-plan-guide", title: "Buying off-plan", text: "Reservation, escrow, construction stages and handover explained.", meta: "Guide" },
          ]}
        />
      </section>

      <QuestionsBlock context="Ways to purchase" />

      <JsonLd data={itemList("Ways to purchase", METHODS.map((m) => ({ url: `/purchase/${m.slug}`, name: m.name })))} />
    </>
  );
}

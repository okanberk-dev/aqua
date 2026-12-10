import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Programs } from "@/components/purchase/Programs";
import { Calculator } from "@/components/purchase/Calculator";
import { PurchaseWays } from "@/components/purchase/PurchaseWays";
import { QuestionsBlock } from "@/components/forms/QuestionsBlock";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Mortgage and ways to purchase",
  description: "Mortgage from 3%, installment plan, trade-in and remote purchase. Calculate your monthly payment.",
};

export default function PurchasePage() {
  return (
    <>
      <div className="wrap pt-4">
        <Breadcrumbs items={[{ href: "/", label: "Main" }, { label: "Mortgage" }]} />
      </div>

      <section className="wrap pb-20 pt-8 md:pb-28 xl:pb-36">
        <Programs />
      </section>

      <section className="wrap section-y !pt-0">
        <div className="grid-12 mb-12 gap-y-6 xl:mb-16">
          <Reveal as="h2" className="t-h1 col-span-4 md:col-span-6">
            Calculate
            <br />
            your benefit
          </Reveal>
          <Reveal as="p" delay={120} className="col-span-4 self-end text-[12px] leading-snug md:col-span-5 md:col-start-7 xl:col-span-4 xl:col-start-8 xl:text-[13px]">
            Assess your capabilities before taking out a mortgage loan secured by existing assets or acquired
            residential premises.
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

      <QuestionsBlock context="Ways to purchase" />
    </>
  );
}

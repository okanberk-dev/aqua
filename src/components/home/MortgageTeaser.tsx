import Image from "next/image";
import Link from "next/link";
import cityView from "@/assets/photos/city-view.jpg";
import { Reveal } from "@/components/ui/Reveal";
import { LeadButton } from "@/components/forms/LeadProvider";

export function MortgageTeaser() {
  return (
    <section className="wrap section-y !pt-0">
      <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-4">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-card md:col-span-5 md:aspect-auto md:min-h-[520px] xl:col-span-4">
          <Image src={cityView} alt="View of the city skyline and the park from the upper floors" fill placeholder="blur" sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={120} className="flex flex-col justify-end rounded-card bg-surface-2 p-5 md:col-span-7 md:p-8 xl:col-span-8 xl:p-10">
          <h2 className="t-h1">
            Mortgage <span className="text-orange">from 3%</span>
          </h2>
          <p className="mt-4 text-[clamp(18px,1.5vw,28px)] leading-tight tracking-[-0.03em]">
            Without increasing the price of the apartment!
          </p>
          <p className="t-body mt-6 max-w-[52ch]">
            From 3% for the entire loan term – up to 30 years. Down payment from 15%. We will compare offers of partner
            banks and pick the best one for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <LeadButton kind="request" context="Mortgage from 3%" className="btn btn-solid">
              Leave a request
            </LeadButton>
            <Link href="/purchase#calculator" className="btn btn-line">
              Calculate your benefit
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

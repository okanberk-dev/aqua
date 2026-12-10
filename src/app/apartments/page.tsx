import type { Metadata } from "next";
import { Catalog } from "@/components/apartments/Catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Squiggle } from "@/components/ui/Doodles";

export const metadata: Metadata = {
  title: "Apartment choosing",
  description: "Choose an apartment in AQUA Residence by floor, area, price, layout and advantages.",
};

export default function ApartmentsPage() {
  return (
    <div className="wrap pb-24 pt-4 xl:pb-32">
      <Breadcrumbs items={[{ href: "/", label: "Main" }, { label: "Apartments" }]} />
      <h1 className="t-h1 relative mb-8 mt-6 w-fit md:mb-12 xl:mt-8">
        Apartment choosing
        <Squiggle className="absolute -bottom-3 left-[52%] h-4 w-[48%]" delay={500} />
      </h1>
      <Catalog />
    </div>
  );
}

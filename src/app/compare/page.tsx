import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CompareTable } from "@/components/apartments/CompareTable";

export const metadata = pageMeta({
  title: "Compare apartments",
  description: "Compare up to four apartments side by side: price, area, floor, finishing and advantages.",
  path: "/compare",
  noindex: true,
});

export default function ComparePage() {
  return (
    <div className="wrap pb-24 pt-4 xl:pb-32">
      <Breadcrumbs items={[{ href: "/", label: "Main" }, { href: "/apartments", label: "Apartments" }, { label: "Compare" }]} />
      <h1 className="t-h1 mb-8 mt-6 md:mb-12 xl:mt-8">Compare apartments</h1>
      <CompareTable />
    </div>
  );
}

import { CompareTable } from "@/components/homes/CompareTable";
import { EmptyHomes } from "@/components/homes/EmptyHomes";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Compare homes side by side",
  description: "Up to four homes side by side: floor plan, price, price per m², area, floor, finish and keys. The list is kept in this browser only.",
  path: "/compare",
  card: "saved",
  noindex: true,
});

export default function ComparePage() {
  return (
    <>
      <PageIntro path={crumbs({ href: "/apartments", label: "Homes" }, { label: "Compare" })} title="Side by side" lead="Up to four homes, with their plans at one scale. We mark the lowest price, the largest area and the highest floor." />
      <CompareTable empty={<EmptyHomes title="No homes to compare yet">Press “Compare this home” on up to four homes in the list, then come back here. You can also start with a lit window.</EmptyHomes>} />
    </>
  );
}

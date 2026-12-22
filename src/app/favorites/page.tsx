import { EmptyHomes } from "@/components/homes/EmptyHomes";
import { SavedHomes } from "@/components/homes/SavedHomes";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { IconHeart } from "@/components/ui/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Saved homes",
  description: "The homes you saved while browsing. The list is kept in this browser only and is not sent to anyone.",
  path: "/favorites",
  card: "saved",
  noindex: true,
});

export default function SavedPage() {
  return (
    <>
      <PageIntro path={crumbs({ href: "/apartments", label: "Homes" }, { label: "Saved homes" })} title="Saved homes" lead="The list is kept in this browser only. Nobody else sees it, us included." />
      <SavedHomes
        empty={
          <EmptyHomes title="Nothing saved yet">
            Choose a lit window, or press the heart <IconHeart size={20} className="inline align-[-0.15em]" /> on any home in the list. It will wait for you here.
          </EmptyHomes>
        }
      />
    </>
  );
}

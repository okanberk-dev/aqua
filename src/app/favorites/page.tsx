import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FavoritesList } from "@/components/apartments/FavoritesList";

export const metadata = pageMeta({ title: "Favourites", description: "Apartments you saved.", path: "/favorites", noindex: true });

export default function FavoritesPage() {
  return (
    <div className="wrap pb-24 pt-4 xl:pb-32">
      <Breadcrumbs items={[{ href: "/", label: "Main" }, { href: "/apartments", label: "Apartments" }, { label: "Favourites" }]} />
      <h1 className="t-h1 mb-8 mt-6 md:mb-12 xl:mt-8">Favourites</h1>
      <FavoritesList />
    </div>
  );
}

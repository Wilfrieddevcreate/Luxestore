import { Suspense } from "react";
import ShopContent from "./ShopContent";
import { ProductGridSkeleton } from "@/components/Skeleton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boutique — Tous nos produits premium",
  description: "Parcourez notre catalogue de produits tech et lifestyle premium. Filtrez par catégorie, prix et découvrez nos meilleures offres. Livraison gratuite dès 50€.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-10">
            <div className="skeleton h-8 w-48 rounded mb-2" />
            <div className="skeleton h-5 w-24 rounded" />
          </div>
          <ProductGridSkeleton count={8} />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

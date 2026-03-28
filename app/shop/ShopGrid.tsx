"use client";

import { useSearchParams } from "next/navigation";
import type { Product, Collection } from "@/types/content";
import ProductCard from "@/components/ProductCard";
import CollectionFilter from "@/components/CollectionFilter";

interface ShopGridProps {
  products: Product[];
  collections: Collection[];
}

export default function ShopGrid({ products, collections }: ShopGridProps) {
  const searchParams = useSearchParams();
  const activeCollection = searchParams.get("collection") || "all";

  const filtered =
    activeCollection === "all"
      ? products
      : products.filter((p) => p.collection === activeCollection);

  return (
    <>
      <CollectionFilter collections={collections} />
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-12 text-center font-sans text-sm text-text-meta">
          No products in this collection yet.
        </p>
      )}
    </>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Collection } from "@/types/content";

interface CollectionFilterProps {
  collections: Collection[];
}

export default function CollectionFilter({ collections }: CollectionFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("collection") || "all";

  function handleFilter(slug: string) {
    if (slug === "all") {
      router.push("/shop/", { scroll: false });
    } else {
      router.push(`/shop/?collection=${slug}`, { scroll: false });
    }
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => handleFilter("all")}
        className={`shrink-0 rounded-full px-4 py-2 font-sans text-sm transition-colors ${
          active === "all"
            ? "bg-green-brand text-white"
            : "bg-cream-surface text-text-body hover:border-gold-brand border border-transparent"
        }`}
      >
        All
      </button>
      {collections.map((c) => (
        <button
          key={c.slug}
          onClick={() => handleFilter(c.slug)}
          className={`shrink-0 rounded-full px-4 py-2 font-sans text-sm transition-colors ${
            active === c.slug
              ? "bg-green-brand text-white"
              : "bg-cream-surface text-text-body hover:border-gold-brand border border-transparent"
          }`}
        >
          {c.title}
        </button>
      ))}
    </div>
  );
}

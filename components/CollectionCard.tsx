import Link from "next/link";
import type { Collection } from "@/types/content";

export default function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link
      href={`/shop/collections/${collection.slug}/`}
      className="group block"
    >
      <div className="aspect-[4/3] bg-green-brand/5 flex items-center justify-center border border-green-brand/10 transition-colors group-hover:border-green-brand/30">
        <span className="font-serif text-2xl font-bold text-green-brand/40 group-hover:text-green-brand/70 transition-colors">
          {collection.title.charAt(0)}
        </span>
      </div>
      <h3 className="mt-3 font-serif text-base font-bold text-text-dark group-hover:text-green-brand">
        {collection.title}
      </h3>
      <p className="mt-1 font-sans text-sm text-text-meta">
        {collection.tagline}
      </p>
    </Link>
  );
}

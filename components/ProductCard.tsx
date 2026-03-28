import Image from "next/image";
import type { Product } from "@/types/content";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`group ${!product.inStock ? "opacity-50" : ""}`}>
      <div className="relative aspect-square overflow-hidden bg-cream-surface">
        <Image
          src={product.images[0]}
          alt={`Handmade clay ${product.title} in deep forest green with gold ${product.word} inscription and botanical leaf motif`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="mt-4">
        <span className="inline-block rounded-full bg-gold-brand/15 px-3 py-1 font-sans text-xs font-medium text-gold-brand">
          {product.collectionTitle}
        </span>
        <h3 className="mt-2 font-serif text-lg font-bold text-text-dark">
          {product.title}
        </h3>
        <p className="mt-1 font-serif text-sm italic text-text-body">
          {product.poemExcerpt}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-sans text-sm font-medium tracking-wide text-text-meta uppercase">
            {product.price}
          </span>
          {product.inStock ? (
            <a
              href={product.etsyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm font-medium text-green-brand hover:underline"
            >
              Shop on Etsy →
            </a>
          ) : (
            <span className="font-sans text-sm text-text-meta">
              Currently unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

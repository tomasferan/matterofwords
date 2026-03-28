import Link from "next/link";
import Image from "next/image";
import type { Product, Poem, Collection } from "@/types/content";
import ProductCard from "./ProductCard";
import CollectionCard from "./CollectionCard";
import NewsletterForm from "./NewsletterForm";

interface Props {
  poems: Poem[];
  products: Product[];
  collections: Collection[];
  heroLines: string[];
}

export default function Variation2({ poems, products, collections, heroLines }: Props) {
  return (
    <div>
      {/* Hero: full-width product photo with poem overlay */}
      <section className="relative min-h-[80vh] overflow-hidden">
        <Image
          src={products[0]?.images[0] || "/images/products/may-it-be-01.png"}
          alt="Handmade clay plate in deep forest green with gold leaf botanical motifs"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:bottom-12 md:left-12 md:right-auto md:max-w-lg">
          <div className="bg-green-brand/85 p-8 backdrop-blur-sm">
            {heroLines.slice(0, 4).map((line, i) => (
              <p
                key={i}
                className={`font-serif text-lg italic leading-[1.9] text-white md:text-xl ${
                  line === "" ? "mt-4" : ""
                }`}
              >
                {line || "\u00A0"}
              </p>
            ))}
            <p className="mt-6 font-sans text-xs tracking-wide text-white/70">
              — Matter of Words
            </p>
            <Link
              href="/shop/"
              className="mt-6 inline-block border border-white px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-white hover:text-green-brand"
            >
              Shop the collection →
            </Link>
          </div>
        </div>
      </section>

      {/* 3-column product grid */}
      <section className="bg-cream-surface py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            Made to be held
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.slug}
                className="group transition-all hover:border-green-brand border border-transparent"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-column collection card grid */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            Eleven collections. One intention.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {collections.map((c) => (
              <CollectionCard key={c.slug} collection={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Alternating poem preview rows */}
      <section className="bg-green-light py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            From the notebook
          </h2>
          <div className="mt-10 space-y-16">
            {poems.slice(0, 2).map((poem, i) => (
              <div
                key={poem.slug}
                className={`flex flex-col gap-8 md:flex-row md:items-center ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="aspect-[4/3] bg-green-brand/5 flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-green-brand/20">
                      {poem.title.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-bold text-text-dark">
                    {poem.title}
                  </h3>
                  <p className="mt-3 font-serif text-base italic leading-relaxed text-text-body">
                    {poem.excerptRo}
                  </p>
                  <time className="mt-3 block font-sans text-xs text-text-meta">
                    {poem.date}
                  </time>
                  <Link
                    href={`/poems/${poem.slug}/`}
                    className="mt-4 inline-block font-sans text-sm font-medium text-green-brand hover:underline"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="bg-cream-surface py-20">
        <div className="mx-auto max-w-[600px] px-6 text-center">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            Letters, occasionally
          </h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-sm text-text-meta">
            Poems, new pieces, the process — a few times a year, no more.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}

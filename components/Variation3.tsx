import Link from "next/link";
import Image from "next/image";
import type { Product, Poem, Collection } from "@/types/content";
import NewsletterForm from "./NewsletterForm";

interface Props {
  poems: Poem[];
  products: Product[];
  collections: Collection[];
  heroLines: string[];
}

export default function Variation3({ poems, products, collections, heroLines }: Props) {
  return (
    <div>
      {/* Split hero: green left with poem / cream right with product photo */}
      <section className="grid min-h-[90vh] md:grid-cols-2">
        <div className="flex flex-col justify-center bg-green-brand p-8 md:p-16">
          {heroLines.map((line, i) => (
            <p
              key={i}
              className={`font-serif text-xl italic leading-[1.9] text-white md:text-2xl ${
                line === "" ? "mt-6" : ""
              }`}
            >
              {line || "\u00A0"}
            </p>
          ))}
          <p className="mt-10 font-sans text-sm tracking-wide text-white/60">
            — Matter of Words
          </p>
          <Link
            href="/shop/"
            className="mt-8 inline-block self-start border border-white px-8 py-4 font-sans text-sm font-medium text-white transition-colors hover:bg-white hover:text-green-brand"
          >
            Shop the collection →
          </Link>
        </div>
        <div className="relative min-h-[50vh] md:min-h-0">
          <Image
            src={products[0]?.images[0] || "/images/products/may-it-be-01.png"}
            alt="Handmade clay plate in deep forest green with gold leaf botanical motifs"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* 2-column product rows */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold text-text-dark">
            Made to be held
          </h2>
          <div className="mt-10 space-y-16">
            {products.map((product) => (
              <div
                key={product.slug}
                className="grid gap-8 md:grid-cols-2 md:items-center"
              >
                <div className="relative aspect-square bg-cream-surface">
                  <Image
                    src={product.images[0]}
                    alt={`Handmade clay ${product.title} in deep forest green with gold ${product.word} inscription`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-gold-brand/15 px-3 py-1 font-sans text-xs font-medium text-gold-brand">
                    {product.collectionTitle}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold text-text-dark">
                    {product.title}
                  </h3>
                  <p className="mt-2 font-serif text-base italic text-text-body">
                    {product.poemExcerpt}
                  </p>
                  <p className="mt-4 font-sans text-sm uppercase tracking-wide text-text-meta">
                    {product.material} · {product.dimensions}
                  </p>
                  <p className="mt-2 font-sans text-lg font-medium text-text-dark">
                    {product.price}
                  </p>
                  <a
                    href={product.etsyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block bg-green-brand px-8 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-green-brand/90"
                  >
                    Shop on Etsy →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dense collections grid on green background */}
      <section className="bg-green-brand py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold text-white">
            Eleven collections
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/shop/collections/${c.slug}/`}
                className="group border border-white/20 p-4 transition-colors hover:bg-white/10"
              >
                <h3 className="font-serif text-base font-bold text-white">
                  {c.title}
                </h3>
                <p className="mt-1 font-sans text-xs text-white/0 transition-colors group-hover:text-white/70">
                  {c.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dense poem grid */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold text-text-dark">
            From the notebook
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {poems.map((poem) => (
              <Link
                key={poem.slug}
                href={`/poems/${poem.slug}/`}
                className="group border border-green-brand/10 p-4 transition-colors hover:border-green-brand/30"
              >
                <h3 className="font-serif text-base font-bold text-text-dark group-hover:text-green-brand">
                  {poem.title}
                </h3>
                <time className="mt-1 block font-sans text-xs text-text-meta">
                  {poem.date}
                </time>
                <p className="mt-2 font-serif text-sm italic text-text-body/0 transition-colors group-hover:text-text-body">
                  {poem.excerptRo}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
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

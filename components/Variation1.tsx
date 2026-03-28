import Link from "next/link";
import Image from "next/image";
import type { Product, Poem, Collection } from "@/types/content";
import PoemCard from "./PoemCard";
import NewsletterForm from "./NewsletterForm";

interface Props {
  poems: Poem[];
  products: Product[];
  collections: Collection[];
  heroLines: string[];
}

export default function Variation1({ poems, products, collections, heroLines }: Props) {
  return (
    <div>
      {/* Hero: Single large word + full poem */}
      <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 py-28">
        <h1
          className="font-serif font-bold text-green-brand"
          style={{ fontSize: "clamp(80px, 15vw, 180px)", lineHeight: 1 }}
        >
          After
        </h1>
        <div className="mt-12 max-w-[600px] text-center">
          {heroLines.map((line, i) => (
            <p
              key={i}
              className={`font-serif text-xl italic leading-[1.9] text-text-body md:text-2xl ${
                line === "" ? "mt-6" : ""
              }`}
            >
              {line || "\u00A0"}
            </p>
          ))}
          <p className="mt-10 font-sans text-sm tracking-wide text-text-meta">
            — Matter of Words
          </p>
        </div>
        <Link
          href="/shop/"
          className="mt-12 inline-block bg-green-brand px-8 py-4 font-sans text-sm font-medium tracking-wide text-white transition-colors hover:bg-green-brand/90"
        >
          Shop the objects that hold these words →
        </Link>
      </section>

      {/* Horizontal scroll product strip */}
      <section className="bg-cream-surface py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            Made to be held
          </h2>
          <div className="mt-10 flex gap-8 overflow-x-auto pb-4 scrollbar-none">
            {products.map((product) => (
              <article
                key={product.slug}
                className="w-[300px] shrink-0 border border-green-brand/10"
              >
                <div className="relative aspect-[3/4] bg-cream">
                  <Image
                    src={product.images[0]}
                    alt={`Handmade clay ${product.title} in deep forest green with gold ${product.word} inscription`}
                    fill
                    className="object-cover"
                    sizes="300px"
                  />
                </div>
                <div className="p-4">
                  <p className="font-serif text-base font-bold text-text-dark">
                    {product.word}
                  </p>
                  <p className="mt-1 font-serif text-sm italic text-text-body">
                    {product.poemExcerpt}
                  </p>
                  <a
                    href={product.etsyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-sans text-sm font-medium text-green-brand hover:underline"
                  >
                    Find on Etsy →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Typographic collections list */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            Eleven collections. One intention.
          </h2>
          <div className="mt-10 space-y-3">
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/shop/collections/${c.slug}/`}
                className="block font-serif text-2xl font-bold text-text-dark/60 transition-colors hover:text-green-brand md:text-3xl"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest poems */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="font-serif text-2xl font-bold italic text-text-dark">
            From the notebook
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {poems.slice(0, 2).map((poem) => (
              <PoemCard key={poem.slug} poem={poem} />
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <blockquote className="border-l-4 border-gold-brand pl-8">
            <p className="font-serif text-2xl italic leading-relaxed text-text-dark md:text-3xl">
              I make words you can hold in your hands.
            </p>
          </blockquote>
        </div>
      </section>

      {/* Newsletter inline */}
      <section className="py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-center font-serif text-2xl font-bold italic text-text-dark">
            Letters, occasionally
          </h2>
          <p className="mx-auto mt-4 max-w-md text-center font-sans text-sm text-text-meta">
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

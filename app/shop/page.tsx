import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts, getAllCollections } from "@/lib/mdx";
import ProductCard from "@/components/ProductCard";
import CollectionFilter from "@/components/CollectionFilter";
import JsonLd from "@/components/JsonLd";
import ShopGrid from "./ShopGrid";

export const metadata: Metadata = {
  title: "Shop — Matter of Words",
  description:
    "Handmade clay plates, bowls, and magnets with meaningful words and botanical gold leaf designs. Each piece is shaped by hand.",
};

export default function ShopPage() {
  const products = getAllProducts();
  const collections = getAllCollections();

  const productJsonLd = products.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.poemExcerpt,
    image: `https://matterofwords.com${p.images[0]}`,
    offers: {
      "@type": "Offer",
      url: p.etsyUrl,
      priceCurrency: "EUR",
      price: p.price.replace("€", ""),
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  }));

  return (
    <>
      {productJsonLd.map((ld, i) => (
        <JsonLd key={i} data={ld} />
      ))}

      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h1 className="font-serif text-4xl font-bold text-text-dark md:text-5xl">
          Shop
        </h1>
        <p className="mt-4 max-w-lg font-serif text-lg italic text-text-body">
          Each piece is handmade in clay. The words are chosen one at a time.
        </p>

        <div className="mt-10">
          <Suspense fallback={null}>
            <ShopGrid products={products} collections={collections} />
          </Suspense>
        </div>

        {/* FAQ Section */}
        <section className="mt-20 border-t border-green-brand/10 pt-16">
          <h2 className="font-serif text-2xl font-bold text-text-dark">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-8">
            <div>
              <h3 className="font-sans text-base font-medium text-text-dark">
                What is Matter of Words?
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-body">
                Matter of Words is a small studio creating handmade clay objects
                — plates, bowls, and magnets — with meaningful words pressed
                into the surface and decorated with botanical gold leaf motifs.
                Each piece is made by a Romanian poet and clay artist.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-base font-medium text-text-dark">
                Are these products food safe?
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-body">
                These pieces are decorative objects made from air-dry clay. They
                are not food safe and should not be used for eating or drinking.
                They are perfect as ring dishes, desk companions, or display
                pieces.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-base font-medium text-text-dark">
                Can I order custom words?
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-body">
                Yes — custom word pieces can be made to order. Please message the
                shop on Etsy with your word and preferred piece type (plate,
                bowl, or magnet) for a quote and timeline.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-base font-medium text-text-dark">
                What makes a meaningful gift for someone grieving?
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-text-body">
                A gift that acknowledges what someone is feeling — without trying
                to fix it — is one of the most meaningful things you can give.
                Pieces from The Gentle Reminders collection carry words like
                &ldquo;All Is Well&rdquo; and &ldquo;Breathe&rdquo; — small
                anchors for hard days.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-green-brand/10 pt-12 text-center">
          <p className="font-serif text-lg italic text-text-body">
            Want a custom word? I make pieces to order.{" "}
            <a
              href="https://www.etsy.com/shop/matterofwords?utm_source=matterofwords&utm_medium=website&utm_campaign=custom"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-green-brand not-italic hover:underline"
            >
              Message me on Etsy →
            </a>
          </p>
        </section>
      </div>
    </>
  );
}

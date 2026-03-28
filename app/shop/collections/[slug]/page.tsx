import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllCollections, getCollection, getAllProducts } from "@/lib/mdx";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const collections = getAllCollections();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.title} — Matter of Words`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const allProducts = getAllProducts();
  const products = allProducts.filter((p) => p.collection === slug);

  return (
    <div>
      <section className="bg-green-light py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="font-serif text-4xl font-bold text-text-dark md:text-5xl">
            {collection.title}
          </h1>
          <p className="mt-3 font-serif text-lg italic text-text-body">
            {collection.tagline}
          </p>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-text-body">
            {collection.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        {products.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center font-sans text-base text-text-meta">
            New pieces coming soon to this collection.
          </p>
        )}

        <div className="mt-16">
          <Link
            href="/shop/"
            className="font-sans text-sm font-medium text-green-brand hover:underline"
          >
            ← See all collections
          </Link>
        </div>
      </section>
    </div>
  );
}

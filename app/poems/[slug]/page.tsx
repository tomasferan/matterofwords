import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPoems, getPoem, getAllProducts } from "@/lib/mdx";
import PoemFull from "@/components/PoemFull";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import ShareButton from "@/components/ShareButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const poems = getAllPoems();
  return poems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const poem = getPoem(slug);
  if (!poem) return {};
  return {
    title: `${poem.title} — A Poem by Matter of Words`,
    description: poem.excerpt,
  };
}

export default async function PoemPage({ params }: Props) {
  const { slug } = await params;
  const poem = getPoem(slug);
  if (!poem) notFound();

  const allPoems = getAllPoems();
  const currentIndex = allPoems.findIndex((p) => p.slug === slug);
  const prevPoem = currentIndex < allPoems.length - 1 ? allPoems[currentIndex + 1] : null;
  const nextPoem = currentIndex > 0 ? allPoems[currentIndex - 1] : null;

  const parts = poem.content.split("---EN---");
  const contentRo = parts[0].trim();
  const contentEn = parts[1]?.trim() || "";

  const allProducts = getAllProducts();
  const relatedProducts = allProducts.filter((p) =>
    poem.relatedProducts.includes(p.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: poem.title,
    datePublished: poem.date,
    author: { "@type": "Person", name: "Matter of Words" },
    description: poem.excerpt,
    url: `https://matterofwords.com/poems/${poem.slug}/`,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PoemFull
        title={poem.title}
        date={poem.date}
        contentRo={contentRo}
        contentEn={contentEn}
      />

      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-20">
          <h3 className="mb-8 font-serif text-xl font-bold text-text-dark">
            Objects that hold these words
          </h3>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 pb-20">
        {prevPoem ? (
          <Link
            href={`/poems/${prevPoem.slug}/`}
            className="font-sans text-sm text-green-brand hover:underline"
          >
            ← {prevPoem.title}
          </Link>
        ) : (
          <span />
        )}
        {nextPoem ? (
          <Link
            href={`/poems/${nextPoem.slug}/`}
            className="font-sans text-sm text-green-brand hover:underline"
          >
            {nextPoem.title} →
          </Link>
        ) : (
          <span />
        )}
      </div>

      <div className="mx-auto max-w-[1200px] px-6 pb-20 text-center">
        <ShareButton slug={poem.slug} title={poem.title} />
      </div>
    </>
  );
}


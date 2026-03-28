import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About — Matter of Words",
  description:
    "The story of a Romanian poet and clay artist who presses meaningful words into handmade objects. Learn about the process, the poetry, and the clay.",
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matter of Words",
    url: "https://matterofwords.com",
    sameAs: ["https://www.etsy.com/shop/matterofwords"],
    description:
      "A Romanian poet and clay artist creating handmade objects with meaningful words.",
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="py-28">
        <div className="mx-auto max-w-[700px] px-6 text-center">
          <p className="font-serif text-2xl italic leading-relaxed text-text-body md:text-3xl">
            &ldquo;I make words you can hold in your hands.&rdquo;
          </p>
        </div>
      </section>

      {/* Photo placeholder */}
      <section className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto aspect-[16/9] max-w-[700px] bg-green-brand/5 flex items-center justify-center">
          <span className="font-sans text-sm text-text-meta">
            Artist at work — photo coming soon
          </span>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[700px] space-y-6 px-6">
          <p className="font-sans text-base leading-relaxed text-text-body">
            I am a Romanian poet who works with clay. The two things are not as
            different as they sound. A poem is a small container for a feeling.
            So is a bowl.
          </p>
          <p className="font-sans text-base leading-relaxed text-text-body">
            I started pressing words into clay because I wanted to make
            something you could hold while you were feeling a thing that words
            alone couldn&apos;t reach. A plate that says &ldquo;May It
            Be&rdquo; is not a decoration. It is a prayer that has taken
            physical form.
          </p>
          <p className="font-sans text-base leading-relaxed text-text-body">
            Each piece is made by hand from air-dry clay, painted in deep forest
            green, and decorated with gold leaf botanical motifs. The words are
            pressed in before the clay sets — so they become part of the
            material, not something placed on top.
          </p>
          <p className="font-sans text-base leading-relaxed text-text-body">
            I write the poems alongside the clay. Sometimes the poem comes
            first, and the word finds its way onto a plate. Sometimes I press a
            word into clay and the poem writes itself later. The process is the
            same: choose one word, hold it, see if it stays.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[700px] px-6 text-center">
          <p className="font-serif text-xl italic leading-[1.9] text-text-body">
            I do not make many things.
          </p>
          <p className="font-serif text-xl italic leading-[1.9] text-text-body">
            I make small things with large words.
          </p>
          <p className="font-serif text-xl italic leading-[1.9] text-text-body">
            That is enough.
          </p>
        </div>
      </section>

      <section className="pb-28 text-center">
        <a
          href="https://www.etsy.com/shop/matterofwords?utm_source=matterofwords&utm_medium=website&utm_campaign=about"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-brand px-8 py-4 font-sans text-sm font-medium tracking-wide text-white transition-colors hover:bg-green-brand/90"
        >
          Find the objects in my Etsy shop →
        </a>
      </section>
    </>
  );
}

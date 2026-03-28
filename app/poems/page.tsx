import type { Metadata } from "next";
import { getAllPoems } from "@/lib/mdx";
import PoemCard from "@/components/PoemCard";

export const metadata: Metadata = {
  title: "Poems — Matter of Words",
  description:
    "Original poetry in Romanian with English translations. Words about love, grief, healing, and the quiet moments between.",
};

export default function PoemsPage() {
  const poems = getAllPoems();

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="font-serif text-4xl font-bold text-text-dark md:text-5xl">
        Poems
      </h1>
      <p className="mt-4 max-w-lg font-sans text-base text-text-meta">
        Original poems in Romanian with English translations. Written alongside
        the clay — sometimes before, sometimes after.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {poems.map((poem) => (
          <PoemCard key={poem.slug} poem={poem} />
        ))}
      </div>
    </div>
  );
}

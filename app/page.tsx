import { Suspense } from "react";
import { getAllPoems, getAllProducts, getAllCollections } from "@/lib/mdx";
import HomepageSwitcher from "@/components/HomepageSwitcher";

const heroLines = [
  "Ai lăsat cana de cafea pe pervaz.",
  "N-am mișcat-o.",
  "Uneori mai torn puțină apă peste urma veche",
  "ca să rămână.",
  "",
  "Există un cuvânt pentru asta în fiecare limbă.",
  "Niciunul nu e cel potrivit.",
  "",
  "Încerc să las cana să fie doar o cană.",
  "Uneori reușesc.",
  "E de ajuns.",
];

export default function Home() {
  const poems = getAllPoems();
  const products = getAllProducts();
  const collections = getAllCollections();

  return (
    <Suspense fallback={null}>
      <HomepageSwitcher
        poems={poems}
        products={products}
        collections={collections}
        heroLines={heroLines}
      />
    </Suspense>
  );
}

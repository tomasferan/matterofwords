"use client";

import { useSearchParams } from "next/navigation";
import type { Product, Poem, Collection } from "@/types/content";
import Variation1 from "./Variation1";
import Variation2 from "./Variation2";
import Variation3 from "./Variation3";

interface Props {
  poems: Poem[];
  products: Product[];
  collections: Collection[];
  heroLines: string[];
}

export default function HomepageSwitcher(props: Props) {
  const searchParams = useSearchParams();
  const v = searchParams.get("v");

  if (v === "2") return <Variation2 {...props} />;
  if (v === "3") return <Variation3 {...props} />;
  return <Variation1 {...props} />;
}

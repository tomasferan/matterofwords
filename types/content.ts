export interface Collection {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  coverImage: string;
  order: number;
  featured: boolean;
}

export interface Product {
  title: string;
  slug: string;
  collection: string;
  collectionTitle: string;
  price: string;
  etsyUrl: string;
  images: string[];
  word: string;
  material: string;
  dimensions: string;
  poemExcerpt: string;
  tags: string[];
  inStock: boolean;
  featured: boolean;
  content: string;
}

export interface Poem {
  title: string;
  titleRo: string;
  slug: string;
  date: string;
  tags: string[];
  excerpt: string;
  excerptRo: string;
  relatedCollection: string;
  relatedProducts: string[];
  lang: string;
  content: string;
  contentEn?: string;
}

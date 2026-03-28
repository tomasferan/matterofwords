import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Poem, Product, Collection } from "@/types/content";

const contentDir = path.join(process.cwd(), "content");

function readMdxFiles<T>(dir: string): (T & { content: string })[] {
  const fullPath = path.join(contentDir, dir);
  if (!fs.existsSync(fullPath)) return [];
  const files = fs.readdirSync(fullPath).filter((f) => f.endsWith(".mdx"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(fullPath, file), "utf-8");
    const { data, content } = matter(raw);
    return { ...data, content } as T & { content: string };
  });
}

function readMdxFile<T>(dir: string, slug: string): (T & { content: string }) | null {
  const filePath = path.join(contentDir, dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { ...data, content } as T & { content: string };
}

// Poems
export function getAllPoems(): Poem[] {
  return readMdxFiles<Poem>("poems").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPoem(slug: string): Poem | null {
  return readMdxFile<Poem>("poems", slug);
}

// Products
export function getAllProducts(): Product[] {
  return readMdxFiles<Product>("products");
}

export function getProduct(slug: string): Product | null {
  return readMdxFile<Product>("products", slug);
}

// Collections
export function getAllCollections(): Collection[] {
  return readMdxFiles<Collection>("collections").sort(
    (a, b) => a.order - b.order
  );
}

export function getCollection(slug: string): Collection | null {
  return readMdxFile<Collection>("collections", slug);
}

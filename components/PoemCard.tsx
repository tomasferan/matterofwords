import Link from "next/link";
import type { Poem } from "@/types/content";

export default function PoemCard({ poem }: { poem: Poem }) {
  return (
    <article className="group">
      <Link href={`/poems/${poem.slug}/`} className="block">
        <h3 className="font-serif text-xl font-bold text-text-dark group-hover:text-green-brand">
          {poem.title}
        </h3>
        <p className="mt-2 font-serif text-base italic leading-relaxed text-text-body">
          {poem.excerptRo}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <time className="font-sans text-xs text-text-meta">{poem.date}</time>
          <div className="flex gap-2">
            {poem.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gold-brand/10 px-2 py-0.5 font-sans text-xs text-gold-brand"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <span className="mt-3 inline-block font-sans text-sm font-medium text-green-brand">
          Read →
        </span>
      </Link>
    </article>
  );
}

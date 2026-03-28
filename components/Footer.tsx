import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-green-brand/10 bg-cream-surface">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="text-center">
          <p className="font-serif text-lg font-bold tracking-wide text-green-brand">
            MATTER OF WORDS
          </p>
          <p className="mt-2 font-serif text-sm italic text-text-body">
            Words pressed into earth. Made to be held.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/poems/"
            className="font-sans text-sm text-text-body hover:text-green-brand"
          >
            Poems
          </Link>
          <Link
            href="/shop/"
            className="font-sans text-sm text-text-body hover:text-green-brand"
          >
            Shop
          </Link>
          <Link
            href="/about/"
            className="font-sans text-sm text-text-body hover:text-green-brand"
          >
            About
          </Link>
          <a
            href="https://www.etsy.com/shop/matterofwords?utm_source=matterofwords&utm_medium=website&utm_campaign=footer"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-text-body hover:text-green-brand"
          >
            Etsy Shop ↗
          </a>
        </div>

        <div className="mx-auto mt-12 max-w-md">
          <p className="mb-4 text-center font-sans text-sm text-text-meta">
            Letters, occasionally — poems, new pieces, the process.
          </p>
          <NewsletterForm />
        </div>

        <p className="mt-12 text-center font-sans text-xs text-text-meta">
          © {new Date().getFullYear()} Matter of Words
        </p>
      </div>
    </footer>
  );
}

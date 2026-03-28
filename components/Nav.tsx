"use client";

import { useState } from "react";
import Link from "next/link";

const collections = [
  { title: "The Wise Cats", slug: "wise-cats" },
  { title: "The Gentle Reminders", slug: "gentle-reminders" },
  { title: "The Hopeful Ones", slug: "hopeful-ones" },
  { title: "The Dreams", slug: "dreams" },
  { title: "The Love", slug: "love" },
  { title: "The Mindful Ones", slug: "mindful-ones" },
  { title: "The Present", slug: "present" },
  { title: "The Family", slug: "family" },
  { title: "The Reminders", slug: "reminders" },
  { title: "The Universe", slug: "universe" },
  { title: "The Magic", slug: "magic" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-green-brand/10 bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-lg font-bold tracking-wide text-green-brand"
        >
          MATTER OF WORDS
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/poems/"
            className="font-sans text-sm font-medium text-text-body hover:text-green-brand"
          >
            Poems
          </Link>
          <Link
            href="/shop/"
            className="font-sans text-sm font-medium text-text-body hover:text-green-brand"
          >
            Shop
          </Link>
          <div className="relative">
            <button
              onClick={() => setCollectionsOpen(!collectionsOpen)}
              onBlur={() => setTimeout(() => setCollectionsOpen(false), 200)}
              className="font-sans text-sm font-medium text-text-body hover:text-green-brand"
            >
              Collections ▾
            </button>
            {collectionsOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 border border-green-brand/10 bg-cream py-2">
                {collections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop/collections/${c.slug}/`}
                    className="block px-4 py-2 font-sans text-sm text-text-body hover:bg-green-brand/5 hover:text-green-brand"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/about/"
            className="font-sans text-sm font-medium text-text-body hover:text-green-brand"
          >
            About
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden font-sans text-sm text-text-body"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[57px] z-40 bg-cream md:hidden">
          <div className="flex flex-col gap-1 p-6">
            <Link
              href="/poems/"
              onClick={() => setMobileOpen(false)}
              className="py-3 font-sans text-lg font-medium text-text-dark"
            >
              Poems
            </Link>
            <Link
              href="/shop/"
              onClick={() => setMobileOpen(false)}
              className="py-3 font-sans text-lg font-medium text-text-dark"
            >
              Shop
            </Link>
            <button
              onClick={() => setMobileCollectionsOpen(!mobileCollectionsOpen)}
              className="py-3 text-left font-sans text-lg font-medium text-text-dark"
            >
              Collections {mobileCollectionsOpen ? "▴" : "▾"}
            </button>
            {mobileCollectionsOpen && (
              <div className="ml-4 flex flex-col gap-1">
                {collections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop/collections/${c.slug}/`}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 font-sans text-base text-text-body"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            )}
            <Link
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="py-3 font-sans text-lg font-medium text-text-dark"
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

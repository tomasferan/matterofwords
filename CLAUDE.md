# Matter of Words — Claude Code Instructions

## Project
- Poetry blog + clay product shop gateway
- Domain: matterofwords.com
- Etsy shop: Matter of Words on Etsy
- PRD: read docs/MATTER_OF_WORDS_PRD.md for full requirements

## Stack
- Next.js 16, App Router, TypeScript strict
- Tailwind CSS v4 — utility classes only, no inline styles
- Static export: output: 'export' in next.config.ts
- MDX content: gray-matter + next-mdx-remote
- Hosting: Cloudflare Pages (NOT Workers, NOT next-on-pages)
- Build output directory: out

## Commands
- Dev: npm run dev
- Build: npm run build (must produce /out with zero errors)
- Type check: npx tsc --noEmit

## Design Rules (MUST follow)
- Brand green: #1B5E3B (class: text-green-brand, bg-green-brand)
- Brand gold: #C9A84C (class: text-gold-brand, bg-gold-brand)
- Background: #FAF7F2 (class: bg-cream)
- Serif font (poems): font-serif → Playfair Display
- Sans font (UI): font-sans → Inter
- NO rounded-xl on cards — use rounded-sm or no radius
- NO drop shadows — no shadow-* classes on cards
- NO gradients
- Poem sections: minimum py-28 padding
- Max content width: max-w-[1200px], always centred

## Collections (all 11 — exact slugs)
wise-cats | gentle-reminders | hopeful-ones | dreams | love |
mindful-ones | present | family | reminders | universe | magic

## Code Rules
- TypeScript strict — no 'any' types
- All types in types/content.ts — never inline type definitions in components
- All MDX loading via lib/mdx.ts — never read files directly in page components
- All images: next/image with descriptive alt text
- Etsy links: always target="_blank" rel="noopener noreferrer" with UTM params
- Client components: use 'use client' directive only when needed (CollectionFilter, NewsletterForm)
- One component per file in /components

## Content Rules
- Romanian poems: original first (large Playfair Italic), English below labelled "In English:"
- Every product card: exactly ONE Etsy CTA button
- Sample poem "After" is the placeholder across all variations
- Out-of-stock products: show greyed out, never hide

## Phases
Build in order: Phase 1 → 2 → 3 → 4 → 5 → 6 → 7
Verify each phase builds (npm run build) before starting the next.

## What NOT to do
- Do NOT add any checkout or cart functionality
- Do NOT embed Etsy iframes or widgets
- Do NOT add comments to poem pages
- Do NOT use @cloudflare/next-on-pages (deprecated)
- Do NOT use CSS parallax or page transition animations
- Do NOT use localStorage for collection filter state — use URL query params

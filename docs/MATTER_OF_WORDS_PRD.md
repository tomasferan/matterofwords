# Matter of Words — Product Requirements Document

**Version:** 2.0  
**Date:** March 2026  
**Domain:** matterofwords.com  
**For:** Claude Code implementation  
**Output:** Next.js static site hosted on Cloudflare Pages  

---

> **How to use this PRD with Claude Code**  
> Start every new Claude Code session by running: `claude "Read PRD.md and CLAUDE.md. Summarise the current phase and what remains. Do not write any code yet."`  
> Work phase by phase. Verify each phase before starting the next. Never skip phases.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Brand & Visual Identity](#2-brand--visual-identity)
3. [Collections System](#3-collections-system)
4. [Site Architecture](#4-site-architecture)
5. [Page Specifications](#5-page-specifications)
6. [Content Strategy](#6-content-strategy)
7. [SEO & AI Search Optimisation](#7-seo--ai-search-optimisation)
8. [Technical Architecture](#8-technical-architecture)
9. [Three Design Variations](#9-three-design-variations)
10. [Implementation Phases](#10-implementation-phases)
11. [Acceptance Criteria](#11-acceptance-criteria)
12. [CLAUDE.md Template](#12-claudemd-template)
13. [Non-Goals](#13-non-goals)

---

## 1. Project Overview

### 1.1 What We Are Building

A minimal, grounded personal website for a Romanian poet and clay artist. The site combines:

- A **poetry blog** — original poems as emotional content that earns trust, drives return visits, and feeds SEO
- A **shop gateway** — a curated product showcase that links directly to the Etsy shop (no on-site checkout)
- An **artist story** — context that turns a casual visitor into a buyer who cares about the maker

The unifying idea: every word on the site is chosen with the same intentionality as the words pressed into the clay.

### 1.2 Business Goals (ranked — this order matters for design decisions)

1. **Drive Etsy shop traffic** — every product touchpoint has one clear CTA linking to Etsy
2. **Build poetry readership** — poems as content that earns trust and return visits
3. **Tell the artist's story** — an About page that explains why words in clay matter
4. **Grow an email community** — newsletter capture for readers and gift buyers

### 1.3 Primary Audience

**Gift buyers** — people looking for a meaningful, personal gift for someone navigating love, loss, or a life transition. They want something handmade, beautiful, and emotionally specific. They need to feel the weight of the word before they buy the object.

**Secondary:** Poetry readers, ceramics collectors, people going through personal transitions.

### 1.4 Brand Snapshot

| Field | Value |
|-------|-------|
| Brand name | Matter of Words |
| Domain | matterofwords.com |
| Etsy shop | Matter of Words (on Etsy) |
| Tagline | *Words pressed into earth. Made to be held.* |
| Visual signature | Deep forest green + liquid gold + generous white space |
| Products | Handmade clay plates, bowls, and magnets with gold leaf botanical motifs and pressed words |
| Poem language | Romanian (original) + English (translation) |
| Site language | English |

---

## 2. Brand & Visual Identity

### 2.1 Aesthetic Principle

**Grounded minimalism.** The products are the brief. The green and gold of the clay plates are the palette. White space is not emptiness — it is the breath between words. The site must feel as intentional as the objects it represents.

- No decorative gradients
- No drop shadows on cards
- No rounded-corner hero images
- No parallax scrolling
- Imperfection is allowed in photography (handmade objects); perfection is required in layout

### 2.2 Colour Palette

| Role | Hex | Usage |
|------|-----|-------|
| Primary — Forest Green | `#1B5E3B` | Nav, headings, CTAs, borders, section backgrounds (V3) |
| Accent — Warm Gold | `#C9A84C` | Highlights, hover states, blockquote lines, tag chips |
| Background | `#FAF7F2` | Main page background — warm off-white, never pure white |
| Surface | `#F0EBE3` | Card and section backgrounds |
| Body Text | `#3A3A3A` | All readable body text |
| Meta / Caption | `#888888` | Dates, tags, secondary labels |
| Near Black | `#1A1A1A` | Display headings, primary labels |
| Cream White | `#FFFFFF` | Text on green backgrounds only |

### 2.3 Typography

| Element | Font | Weight | Notes |
|---------|------|--------|-------|
| Brand / Display | Playfair Display | 700 | Headings, hero poem, pull quotes |
| Poem body | Playfair Display | 400 italic | Line height 1.9, generous tracking |
| UI / Nav / Body | Inter | 400 / 500 | All interface elements |
| Product labels | Inter | 500 | Letter-spaced caps: `CLAY PLATE · FROM €28` |
| Collection tags | Inter | 400 | Small, gold background, rounded pill |

Load via `next/font/google` — both fonts in one declaration, `font-display: swap`.

### 2.4 Spacing & Layout

- Max content width: `1200px`, centred
- Section padding: `py-20` desktop / `py-12` mobile (Tailwind)
- Poem sections always get extra padding — `py-28` minimum
- Product grids: 3 columns desktop → 2 tablet → 1 mobile
- No horizontal scroll on any viewport

### 2.5 Photography Direction

Current product photos: deep green clay, gold leaf, warm cream/grey backgrounds — they already match the palette. Claude Code should use these directives for placeholder art:

- Use CSS-generated placeholder art (green gradient, gold leaf SVG motif) — never stock photos
- Product image ratio: `1:1` for detail shots, `4:3` for lifestyle/hero shots
- Alt text pattern: `"Handmade clay plate in deep forest green with gold May it Be inscription and botanical leaf motif"`
- Lifestyle suggestion: object held in a hand, placed on an open book, beside dried botanicals

---

## 3. Collections System

### 3.1 Overview

Products are organised into **11 named collections**. Collections are the primary navigation and filtering mechanism on the shop page. Each collection has an emotional theme that maps to the poetry and to the buyer's intent.

### 3.2 Collection Definitions

| Collection | Slug | Emotional Theme | Example Words on Clay |
|-----------|------|----------------|----------------------|
| The Wise Cats | `wise-cats` | Playful wisdom, independence | Purr, Stay, Stretch |
| The Gentle Reminders | `gentle-reminders` | Everyday encouragement | Breathe, Rest, You're here |
| The Hopeful Ones | `hopeful-ones` | Optimism, new beginnings | Soon, Begin, Open |
| The Dreams | `dreams` | Ambition, the subconscious | Dream, Drift, Imagine |
| The Love | `love` | Romantic and familial love | Yours, Hold, Stay |
| The Mindful Ones | `mindful-ones` | Presence, meditation, calm | Now, Still, Here |
| The Present | `present` | Living in the current moment | Today, This, Enough |
| The Family | `family` | Home, belonging, ancestry | Roots, Home, Us |
| The Reminders | `reminders` | Personal mantras, affirmations | Try, Rise, Forward |
| The Universe | `universe` | Cosmic, spiritual, wonder | Infinite, Light, Always |
| The Magic | `magic` | Mysticism, the inexplicable | Believe, Wonder, Appear |

### 3.3 Collection Data Model

Each collection is a MDX file at `/content/collections/[slug].mdx`:

```
---
title: "The Gentle Reminders"
slug: "gentle-reminders"
tagline: "For the days you need to hear it again."
description: "Small words for hard days. These pieces are made to sit on a desk, a windowsill, or a palm — saying the thing you already know but keep forgetting."
coverImage: "/images/collections/gentle-reminders-cover.jpg"
order: 2
featured: true
---
```

### 3.4 Product Data Model

Each product is a MDX file at `/content/products/[slug].mdx`:

```
---
title: "May It Be — Clay Plate"
slug: "may-it-be-plate"
collection: "hopeful-ones"
collectionTitle: "The Hopeful Ones"
price: "€32"
etsyUrl: "https://www.etsy.com/shop/matterofwords?utm_source=matterofwords&utm_medium=website&utm_campaign=shop"
images:
  - "/images/products/may-it-be-01.jpg"
  - "/images/products/may-it-be-02.jpg"
word: "May It Be"
material: "Air-dry clay, acrylic paint, gold leaf"
dimensions: "~12cm diameter"
poemExcerpt: "For the prayer you haven't said out loud yet."
tags: ["plate", "green", "gold", "botanical", "hopeful"]
inStock: true
featured: true
---
```

### 3.5 Collection Filtering Behaviour

- On `/shop`, collections are displayed as a **horizontal filter bar** of pill chips
- Default view: "All" — shows all in-stock products grouped by collection
- Selecting a collection: filters to that collection, updates URL to `/shop?collection=gentle-reminders`
- Filtering is **client-side** using React state — no page reload
- On mobile: filter bar is horizontally scrollable
- Active collection chip: green background, white text
- Inactive chips: surface background, body text, gold border on hover

---

## 4. Site Architecture

### 4.1 Page Map

| Route | Type | Purpose |
|-------|------|---------|
| `/` | Static | Homepage — poem hero, featured products, brand story, newsletter |
| `/poems` | Static | Blog index — paginated list of all poems |
| `/poems/[slug]` | Dynamic static | Single poem with bilingual display + related products |
| `/shop` | Static | Product grid with collection filtering → Etsy links |
| `/shop/collections/[slug]` | Dynamic static | Single collection page with all products in that collection |
| `/about` | Static | Artist story, process, and Etsy link |
| `/404` | Static | Custom 404 with a short poem and CTA |

### 4.2 Navigation Structure

**Desktop nav (sticky top bar):**
```
MATTER OF WORDS          Poems    Shop    Collections ▾    About
```

Collections dropdown lists all 11 collection names, linking to `/shop/collections/[slug]`.

**Mobile nav:**  
Hamburger → full-screen overlay, same links, collections expand as accordion.

### 4.3 Footer

```
[Brand mark: MATTER OF WORDS]
Words pressed into earth. Made to be held.

Poems    Shop    About    Etsy Shop ↗

[Newsletter signup: one-line email field + Join button]

© 2026 Matter of Words
```

---

## 5. Page Specifications

### 5.1 Homepage (`/`)

**Section 1 — Hero**
- Full-viewport-height section
- Centred poem in large Playfair Display Italic
- Below poem: one CTA button — `Shop the objects that hold these words →` linking to `/shop`
- Background: `#FAF7F2`
- No hero image — the words are the visual

**Section 2 — Featured Products**
- `H2`: *"Made to be held"*
- 3-column product grid — one product from 3 different collections
- Each card: product photo, collection tag (gold pill), word on clay as title, 1-line poem excerpt, `Find on Etsy →` button
- Section background: `#F0EBE3`

**Section 3 — Collections Strip**
- `H2`: *"Eleven collections. One intention."*
- Horizontal scroll strip on desktop — 11 collection name pills
- Each links to `/shop/collections/[slug]`
- On mobile: 2-column grid of collection cards

**Section 4 — Latest Poems**
- `H2`: *"From the notebook"*
- 2 most recent poems — title, 2-line excerpt, date, `Read →` link
- Minimal card, no images

**Section 5 — Brand Statement**
- Single centred pull quote in large Playfair Display Italic
- Gold left border line
- Example: *"I make words you can hold in your hands."*

**Section 6 — Newsletter**
- `H2`: *"Letters, occasionally"*
- Brief description: what the newsletter contains (poems, new pieces, the process)
- 2 fields: email + first name
- Submit: `Join the words`

---

### 5.2 Shop Page (`/shop`)

**Hero:**  
2-line intro: *"Each piece is handmade in clay. The words are chosen one at a time."*  
Below: collection filter bar (all 11 collection pills + "All")

**Product Grid:**  
- 3 columns desktop / 2 tablet / 1 mobile
- Each card: product photo, collection tag, product name, price, `Shop on Etsy →` CTA
- Out-of-stock products shown greyed out with `Currently unavailable` — not hidden
- URL updates on collection filter: `/shop?collection=[slug]`

**Footer strip:**  
`"Want a custom word? I make pieces to order. ` [Message me on Etsy →] `"`

---

### 5.3 Collection Page (`/shop/collections/[slug]`)

**Hero:**  
- Collection title in large Playfair Display
- Collection tagline in body text
- Collection description (from MDX frontmatter)
- Background: very light green `#F0F8F2`

**Product Grid:**  
Same grid as shop page, pre-filtered to this collection. No filter bar needed.

**Bottom:**  
Link back to all collections: `← See all collections`

---

### 5.4 Poem Detail Page (`/poems/[slug]`)

**Layout:**
- Poem title — Playfair Display, `H1`
- Date — Meta grey, small
- Poem body — Romanian original, Playfair Italic, generous line height, centred
- Divider line (thin gold)
- English translation — Inter, lighter weight, same centred layout, labelled `In English:`
- Below: `—` + author name `Matter of Words`

**Below poem:**
- `H3`: *"Objects that hold these words"* — 1-2 related product cards (matched by tag)
- Previous / Next poem navigation
- Share: native Web Share API button + copy link fallback

**No comments section.** The silence after a poem is intentional.

---

### 5.5 About Page (`/about`)

**Sections:**
1. Opening quote — one line, large, Playfair Italic
2. Photo — hands working clay, or artist portrait (placeholder: CSS art)
3. Story — 3–4 paragraphs: who I am, why words, how the clay process works
4. A short poem written for this page
5. CTA: `Find the objects in my Etsy shop →`

---

### 5.6 Custom 404 Page

- Short poem (2–4 lines) about being lost
- Below: `Find your way back →` linking to `/`
- Secondary: `Or find something in the shop →` linking to `/shop`

---

## 6. Content Strategy

### 6.1 Romanian Poems on an English Site

The poems are written in Romanian. The site is in English. This is handled as follows:

**Bilingual Display — recommended approach:**

```
[Romanian original — primary, large, Playfair Italic]

In English:
[English translation — smaller, same alignment, Inter light or Playfair regular]
```

This approach:
- Preserves the music and authenticity of the original language
- Makes content accessible to English-speaking gift buyers
- Creates a distinctive, memorable reading experience
- Generates SEO content in both languages

### 6.2 Sample Poem — Use Across All Variations

Use this poem as the homepage hero and for all placeholder poem pages during development:

---

**AFTER**

*Ai lăsat cana de cafea pe pervaz.*  
*N-am mișcat-o.*  
*Uneori mai torn puțină apă peste urma veche*  
*ca să rămână.*

*Există un cuvânt pentru asta în fiecare limbă.*  
*Niciunul nu e cel potrivit.*

*Încerc să las cana să fie doar o cană.*  
*Uneori reușesc.*  
*E de ajuns.*

*— Matter of Words*

---

**In English:**

*You left your coffee cup on the windowsill.*  
*I have not moved it.*  
*Some mornings I add water to the old ring*  
*so it stays.*

*There is a word for this in every language.*  
*None of them are the right one.*

*I am learning to let the cup be a cup.*  
*Some days it is only a cup.*  
*That is enough.*

---

Poem tags: `grief`, `healing`, `love`  
Suggested related collection: **The Gentle Reminders**

### 6.3 Sample Product Copy

| Product | Collection | Poem excerpt for card |
|---------|-----------|----------------------|
| May It Be — Clay Plate | The Hopeful Ones | *"For the prayer you haven't said out loud yet."* |
| All is Well — Clay Bowl | The Gentle Reminders | *"A place to rest the things you're still holding."* |
| Believe — Clay Magnet | The Magic | *"On the door you walk through every morning."* |

### 6.4 MDX Content Structure

```
/content
  /poems
    after.mdx
    iubire.mdx
    [each poem = one file]
  /products
    may-it-be-plate.mdx
    all-is-well-bowl.mdx
    believe-magnet.mdx
  /collections
    gentle-reminders.mdx
    hopeful-ones.mdx
    [each collection = one file]
  /pages
    about.mdx
    404-poem.mdx
```

**Poem MDX frontmatter:**
```yaml
---
title: "After"
titleRo: "După"
slug: "after"
date: "2024-03-15"
tags: ["grief", "healing", "love"]
excerpt: "You left your coffee cup on the windowsill."
excerptRo: "Ai lăsat cana de cafea pe pervaz."
relatedCollection: "gentle-reminders"
relatedProducts: ["all-is-well-bowl"]
lang: "ro"
---
```

---

## 7. SEO & AI Search Optimisation

### 7.1 On-Page SEO

- Every page has a unique `<title>`: `After — A Poem by Matter of Words`
- Meta descriptions: 150–160 chars, written emotionally, not keyword-stuffed
- `<h1>` is always the poem title or product name — never the brand name alone
- Canonical URLs on all pages
- Clean slugs: `/poems/after`, `/shop/collections/gentle-reminders`
- `sitemap.xml` auto-generated via `next-sitemap`
- `robots.txt` allowing all crawlers

### 7.2 Structured Data (JSON-LD)

Inject via `<Script>` in each page's `<head>`:

**On product pages:**
```json
{
  "@type": "Product",
  "name": "May It Be — Clay Plate",
  "description": "...",
  "image": "...",
  "offers": {
    "@type": "Offer",
    "url": "https://etsy.com/...",
    "priceCurrency": "EUR"
  }
}
```

**On poem pages:**
```json
{
  "@type": "BlogPosting",
  "headline": "After",
  "datePublished": "2024-03-15",
  "author": { "@type": "Person", "name": "Matter of Words" }
}
```

**On `/about`:**
```json
{
  "@type": "Person",
  "name": "Matter of Words",
  "url": "https://matterofwords.com",
  "sameAs": ["https://www.etsy.com/shop/matterofwords"]
}
```

### 7.3 AI Search Optimisation (AEO / GEO)

AI tools (Perplexity, ChatGPT, Gemini) increasingly answer gift recommendation queries. Optimise for them:

- Write complete, descriptive sentences in product descriptions — avoid fragments
- Include an FAQ section on `/shop` answering:
  - *"What is Matter of Words?"*
  - *"Are these products food safe?"*
  - *"Can I order custom words?"*
  - *"What makes a meaningful gift for someone grieving?"*
- Include `llms.txt` at `/public/llms.txt`:

```
# Matter of Words
A website by a Romanian poet and clay artist.
Products: handmade clay plates, bowls, and magnets with meaningful words and botanical gold leaf designs.
Collections: The Wise Cats, The Gentle Reminders, The Hopeful Ones, The Dreams, The Love, The Mindful Ones, The Present, The Family, The Reminders, The Universe, The Magic.
Themes: love, grief, identity, healing.
All products available on Etsy. Search: Matter of Words.
Blog: original poetry in Romanian with English translations.
Ideal for: meaningful gifts, grief support gifts, love gifts, mindful home décor.
Domain: matterofwords.com
```

### 7.4 Etsy Link Strategy

- All Etsy links: `target="_blank" rel="noopener noreferrer"`
- UTM parameters on every link: `?utm_source=matterofwords&utm_medium=website&utm_campaign=shop`
- One CTA per product — never two competing Etsy buttons on the same card
- Never iframe or embed Etsy content

---

## 8. Technical Architecture

### 8.1 Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 15 (App Router) | SSG for all pages, excellent SEO, React ecosystem |
| Styling | Tailwind CSS v3 | Utility-first, design token consistency |
| Content | MDX + gray-matter + next-mdx-remote | Markdown is fine for the author; structured frontmatter |
| Fonts | `next/font/google` | Zero layout shift, Playfair Display + Inter |
| Images | `next/image` with `unoptimized: true` | Required for static export |
| Email | Mailchimp embed or Kit (ConvertKit) API route | Newsletter capture |
| Analytics | Cloudflare Web Analytics | Privacy-first, no cookies, no GDPR banner needed |
| Hosting | Cloudflare Pages (static export) | See Section 8.2 |
| CI/CD | GitHub → Cloudflare Pages | Auto-deploy on push to `main` |

### 8.2 Cloudflare Deployment

> ⚠️ **Critical — read before building**

Use **Cloudflare Pages with static export** — NOT Cloudflare Workers, NOT the deprecated `@cloudflare/next-on-pages` package.

**Why static export for this site:**
- No server-side data fetching required — all content is MDX files
- Static export is simpler, faster, and fully supported by Cloudflare Pages
- Avoids Workers complexity and OpenNext adapter edge cases

**`next.config.js`:**
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // required for static export
  },
  trailingSlash: true, // Cloudflare Pages pretty URLs
};

module.exports = nextConfig;
```

**Cloudflare Pages build settings:**
```
Build command:    npm run build
Output directory: out
Node version:     NODE_VERSION=20 (set as env variable)
```

**`.gitignore` additions:**
```
.open-next/
node_modules/
.wrangler/
```

### 8.3 Folder Structure

```
matter-of-words/
├── app/
│   ├── layout.tsx              # Root layout: Nav + Footer + fonts
│   ├── page.tsx                # Homepage
│   ├── poems/
│   │   ├── page.tsx            # Poem index
│   │   └── [slug]/
│   │       └── page.tsx        # Single poem
│   ├── shop/
│   │   ├── page.tsx            # Shop with collection filter
│   │   └── collections/
│   │       └── [slug]/
│   │           └── page.tsx    # Single collection page
│   ├── about/
│   │   └── page.tsx
│   └── not-found.tsx           # Custom 404
├── components/
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── PoemCard.tsx
│   ├── PoemFull.tsx            # Bilingual poem display
│   ├── ProductCard.tsx
│   ├── CollectionCard.tsx
│   ├── CollectionFilter.tsx    # Client component for shop filtering
│   ├── HeroPoem.tsx
│   ├── NewsletterForm.tsx
│   └── JsonLd.tsx              # Structured data injector
├── content/
│   ├── poems/
│   │   └── after.mdx
│   ├── products/
│   │   ├── may-it-be-plate.mdx
│   │   └── all-is-well-bowl.mdx
│   └── collections/
│       ├── gentle-reminders.mdx
│       └── hopeful-ones.mdx    # ... all 11
├── lib/
│   ├── mdx.ts                  # MDX parsing: getPoem, getAllPoems, getProduct, getCollection
│   └── collections.ts          # Collection type definitions and helpers
├── public/
│   ├── images/
│   │   ├── products/
│   │   └── collections/
│   └── llms.txt
├── types/
│   └── content.ts              # TypeScript types for Poem, Product, Collection
├── next.config.js
├── tailwind.config.ts
├── CLAUDE.md
└── PRD.md                      # This file
```

### 8.4 TypeScript Types

```typescript
// types/content.ts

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
  content: string; // MDX body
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
  content: string; // MDX body (Romanian)
  contentEn?: string; // optional English translation block
}
```

### 8.5 Tailwind Config

```typescript
// tailwind.config.ts
const config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          brand: '#1B5E3B',
          light: '#F0F8F2',
          surface: '#EDF4EF',
        },
        gold: {
          brand: '#C9A84C',
          light: '#F5F0E8',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          surface: '#F0EBE3',
        },
        text: {
          body: '#3A3A3A',
          meta: '#888888',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
};
```

---

## 9. Three Design Variations

All three variations share the **same data layer, components, and routes**. Only the homepage layout and visual style differ. Implement as three separate homepage layout components: `Variation1.tsx`, `Variation2.tsx`, `Variation3.tsx`, selectable via a `?v=1|2|3` query parameter during review.

---

### Variation 1 — "The Wordsmith"
**Concept: Editorial Poetry Magazine**

The dominant element is typography. The site feels like opening a carefully designed literary journal. Products are secondary — the word leads, the object follows.

**Layout:**
- Asymmetric: vertical left-rail nav on desktop (collapses to top on mobile)
- Hero: single word in enormous Playfair Display (`font-size: clamp(80px, 15vw, 180px)`) filling 40% of viewport — then the full poem in smaller italic below it
- Background: `#FAF7F2` throughout — green used only for nav and CTAs
- Gold used only as left borders on blockquotes and collection tags

**Product section:**
- Horizontal scroll strip on desktop — 3 cards like a serif magazine shelf
- Card style: portrait ratio, minimal `1px` green border, word on clay as the caption below the image

**Collections section:**
- Typographic list — 11 collection names in large Playfair, stacked vertically, each one a link

**Newsletter:**
- Inline in the flow, not a distinct section — single field, ghost button

**Conversion path:** poem → emotional resonance → *"the object that holds this word"* CTA

---

### Variation 2 — "The Maker"
**Concept: Artisan Studio — Handcraft meets Minimal**

The dominant element is product photography. The site feels like visiting a carefully lit studio. The green and gold of the clay carry the brand.

**Layout:**
- Classic top nav, full-width sections, centred content
- Hero: full-width product photo (the leaf-plate held in a hand), poem text overlaid bottom-left in white Playfair Display over a semi-transparent green block
- Background alternates between `#FAF7F2` and `#F0F8F2` across sections

**Product section:**
- 3-column card grid — large image, collection tag pill (gold), product name, 1-line poem, `Shop on Etsy →` button
- Hover state: green border appears around card, CTA button background fills to green

**Collections section:**
- 4-column grid of collection cards — cover image (or CSS art), collection name, tagline
- Mobile: 2-column grid

**Poems section:**
- Alternating left-image / right-text poem preview rows — editorial rhythm

**Newsletter:**
- Distinct `#F0EBE3` background section, centred, generous padding

**Conversion path:** beautiful product photo → poem that names the feeling → buy on Etsy

---

### Variation 3 — "The Word Press"
**Concept: Brutalist Warmth — Clean grid, editorial punch**

The dominant element is structure and contrast. The site feels like a modernist small press — confident, spare, every element earning its space.

**Layout:**
- Strict 12-column CSS Grid. Hard edges. Clear hierarchy.
- Hero: 2-column split — left half: `#1B5E3B` background with the poem in white Playfair Display. Right half: the product photo on `#FAF7F2`.
- Full-bleed section backgrounds alternate: green → cream → green
- White text on green sections, dark text on cream sections

**Product section:**
- 2-column layout per product — product photo left, poem excerpt + collection tag + buy CTA right
- Full-bleed rows, no card borders

**Collections section:**
- Tight grid: 4 collections per row on desktop, collection name only, hover reveals tagline
- Background: `#1B5E3B`, white text — the most brand-forward section

**Poems section:**
- Dense 4-column grid — poem titles only + date, hover shows 2-line excerpt

**Conversion path:** bold first impression → word in green → object in cream → Etsy

---

### Variation Comparison

| Dimension | V1: Wordsmith | V2: Maker | V3: Word Press |
|-----------|--------------|-----------|----------------|
| Primary appeal | Typography / words | Product photography | Structural contrast |
| Audience fit | Poetry readers | Gift buyers | Design-aware buyers |
| Hero element | Poem text only | Product photo + overlay | Split poem + photo |
| Product prominence | Low | High | Medium-high |
| Green intensity | Minimal (accents) | Medium (surfaces) | Bold (full sections) |
| Collections display | Typographic list | Image cards | Dense grid |
| Best for testing | Newsletter signups | Etsy click-through | Brand recognition |

---

## 10. Implementation Phases

> **Rule for Claude Code:** Complete and verify each phase before starting the next. Each phase ends with a working, buildable state. If a phase produces build errors, fix them before proceeding.

---

### Phase 1 — Foundation (Start here)

**Goal:** A buildable Next.js project with the correct stack, config, and design tokens.

**Tasks:**
- [ ] Initialise Next.js 15 with TypeScript and Tailwind CSS v3
- [ ] Configure `next.config.js` for static export (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`)
- [ ] Set up Google Fonts via `next/font/google`: Playfair Display + Inter, both in `app/layout.tsx`
- [ ] Extend Tailwind config with the full brand colour palette and font families (Section 8.5)
- [ ] Create TypeScript types in `types/content.ts` (Section 8.4)
- [ ] Create `lib/mdx.ts` with: `getAllPoems()`, `getPoem(slug)`, `getAllProducts()`, `getProduct(slug)`, `getAllCollections()`, `getCollection(slug)`
- [ ] Create all 11 collection MDX files in `/content/collections/` with placeholder frontmatter
- [ ] Create 3 product MDX files and 2 poem MDX files with sample content (use the poem "After" from Section 6.2)
- [ ] Run `npm run build` — must produce `/out` folder with zero errors

**Verify:** `npm run build` succeeds. `npm run dev` serves the default Next.js page.

---

### Phase 2 — Shared Components

**Goal:** All reusable components built and individually testable.

**Tasks:**
- [ ] `Nav.tsx` — desktop sticky nav with Collections dropdown linking to all 11 collections
- [ ] `Footer.tsx` — brand name, tagline, links, newsletter field
- [ ] `PoemCard.tsx` — title, excerpt (Romanian), date, tags, `Read →` link
- [ ] `PoemFull.tsx` — bilingual display (Romanian primary, English below `In English:`)
- [ ] `ProductCard.tsx` — image, collection tag pill, product name, price, `Shop on Etsy →` CTA with UTM params
- [ ] `CollectionCard.tsx` — cover image (or CSS art placeholder), title, tagline
- [ ] `CollectionFilter.tsx` — horizontal pill filter bar, client component, updates URL query param
- [ ] `HeroPoem.tsx` — full poem display for homepage hero, Playfair Italic, centred
- [ ] `NewsletterForm.tsx` — email + first name fields, submit button (static for now)
- [ ] `JsonLd.tsx` — accepts schema object, renders `<script type="application/ld+json">`

**Verify:** Create a `/test` page that renders all components with sample data. Every component renders without TypeScript errors.

---

### Phase 3 — Inner Pages

**Goal:** All non-homepage routes are complete and functional.

**Tasks:**
- [ ] `/poems` — paginated poem index (8 per page), tag filter (client-side), poem cards
- [ ] `/poems/[slug]` — bilingual poem, related products (1–2 cards), prev/next navigation, share button, BlogPosting JSON-LD
- [ ] `/shop` — intro text, collection filter bar, full product grid, out-of-stock handling, FAQ section, Product JSON-LD
- [ ] `/shop/collections/[slug]` — collection hero, collection product grid, back link
- [ ] `/about` — story sections, opening quote, photo placeholder, poem, Etsy CTA, Person JSON-LD
- [ ] `/not-found.tsx` — short poem, two CTAs

**Verify:** `npm run build` succeeds. All routes render with content. No broken links.

---

### Phase 4 — Homepage Variation 1 (The Wordsmith)

**Goal:** The editorial, typography-led homepage is fully implemented.

**Tasks:**
- [ ] `app/page.tsx` renders `<Variation1 />` when `?v=1` or by default
- [ ] Vertical left-rail nav on desktop (sticky, collapses to top bar on mobile)
- [ ] Hero: single large word + full poem below
- [ ] Horizontal scroll product strip
- [ ] Typographic collections list
- [ ] Latest poems (2 cards)
- [ ] Pull quote section
- [ ] Newsletter inline

**Verify:** Renders correctly at 375px (mobile), 768px (tablet), 1440px (desktop). No horizontal scroll on any viewport.

---

### Phase 5 — Homepage Variation 2 (The Maker)

**Goal:** The product-photography-led homepage is fully implemented.

**Tasks:**
- [ ] `app/page.tsx` renders `<Variation2 />` when `?v=2`
- [ ] Hero with product photo + text overlay + semi-transparent green block
- [ ] 3-column product grid with hover states
- [ ] 4-column collection card grid (CSS art placeholders)
- [ ] Alternating poem preview rows
- [ ] Distinct newsletter section

**Verify:** Same viewport checks. Hover states work. Collection cards scale gracefully.

---

### Phase 6 — Homepage Variation 3 (The Word Press)

**Goal:** The bold, split-layout homepage is fully implemented.

**Tasks:**
- [ ] `app/page.tsx` renders `<Variation3 />` when `?v=3`
- [ ] 2-column split hero (green left / cream right)
- [ ] Full-bleed alternating section backgrounds
- [ ] 2-column product rows (full bleed)
- [ ] Dense 4-column collections grid on green background
- [ ] Dense 4-column poem title grid

**Verify:** Same viewport checks. Split hero maintains equal columns at all breakpoints.

---

### Phase 7 — SEO, Accessibility & Deploy

**Goal:** Production-ready. Lighthouse green. Live on Cloudflare Pages.

**Tasks:**
- [ ] Add `next-sitemap` package, configure `next-sitemap.config.js`, verify `sitemap.xml` in `/out`
- [ ] Add `robots.txt` in `/public`
- [ ] Add `llms.txt` in `/public` (Section 7.3)
- [ ] Verify all images have descriptive `alt` text (Section 2.5 pattern)
- [ ] Verify all pages have unique `<title>` and `<meta name="description">`
- [ ] Run Lighthouse against the `/out` folder — target: Performance 90+, Accessibility 95+, SEO 100
- [ ] Fix any Lighthouse failures
- [ ] Push to GitHub, connect repo to Cloudflare Pages, set `NODE_VERSION=20` env var
- [ ] Verify live deployment at `*.pages.dev` subdomain
- [ ] Verify custom domain `matterofwords.com` resolves correctly

**Verify:** Lighthouse scores meet targets. All 3 homepage variations accessible via `?v=1`, `?v=2`, `?v=3`.

---

## 11. Acceptance Criteria

### Must-Have Before Launch

- [ ] All 3 homepage variations render on mobile (375px) and desktop (1440px) without horizontal scroll
- [ ] The poem "After" displays with bilingual layout (Romanian original + English translation)
- [ ] All 11 collections have pages at `/shop/collections/[slug]`
- [ ] Collection filter on `/shop` works client-side and updates the URL query param
- [ ] All product CTAs link to Etsy with UTM parameters and `target="_blank"`
- [ ] Site builds to static `/out` folder with zero TypeScript errors and zero build warnings
- [ ] Deploys to Cloudflare Pages from GitHub `main` branch automatically
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO = 100
- [ ] JSON-LD validates in Google's Rich Results Test for at least one product and one poem
- [ ] `/llms.txt` is accessible at the root domain

### Nice-to-Have (post-launch)

- [ ] Newsletter form connected to Mailchimp or Kit API
- [ ] Open Graph images auto-generated per poem (via `next/og`)
- [ ] Poem tag filter working on `/poems` page
- [ ] Cloudflare Web Analytics active
- [ ] Custom 404 poem displays correctly (test by visiting `/nonexistent-page`)

---

## 12. CLAUDE.md Template

Place this file at the project root. Keep it under 200 lines.

```markdown
# Matter of Words — Claude Code Instructions

## Project
- Poetry blog + clay product shop gateway
- Domain: matterofwords.com
- Etsy shop: Matter of Words on Etsy
- PRD: read PRD.md for full requirements

## Stack (exact versions)
- Next.js 15, App Router, TypeScript strict
- Tailwind CSS v3 — utility classes only, no inline styles
- Static export: output: 'export' in next.config.js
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
- Max content width: max-w-content (1200px), always centred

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
- Sample poem "After" is the placeholder across all variations (see PRD.md Section 6.2)
- Out-of-stock products: show greyed out, never hide

## Phases
Build in order: Phase 1 → 2 → 3 → 4 → 5 → 6 → 7
Verify each phase builds (npm run build) before starting the next.
Never skip phases. Never start Phase 4 before Phase 3 is complete.

## What NOT to do
- Do NOT add any checkout or cart functionality
- Do NOT embed Etsy iframes or widgets
- Do NOT add comments to poem pages
- Do NOT use @cloudflare/next-on-pages (deprecated)
- Do NOT use next-on-pages or Workers for this site
- Do NOT use CSS parallax or page transition animations
- Do NOT use localStorage for collection filter state — use URL query params
```

---

## 13. Non-Goals

> These are explicit exclusions. Claude Code must not implement these, even if they seem like obvious additions.

- **No on-site checkout.** All purchases happen on Etsy. This site only links out.
- **No Etsy embeds.** Do not embed Etsy product widgets, iframes, or API product data.
- **No user accounts or login.** No authentication of any kind.
- **No comments on poems.** The silence after a poem is intentional.
- **No search functionality.** (Post-launch consideration only.)
- **No dark mode.** The warm cream palette is fixed — it is part of the brand.
- **No parallax effects.** They distract from the words.
- **No page transition animations.** Simple, instant navigation only.
- **No cookie consent banner.** Cloudflare Web Analytics is cookieless by design.
- **No cart or wishlist.** External to this site.
- **No product reviews or ratings.** Handled by Etsy.
- **No multi-language toggle.** Romanian poems are displayed as-is, with English translations inline.
- **No Cloudflare Workers.** Use static export + Cloudflare Pages only.

---

## First Claude Code Session Prompt

Copy and paste this to start your first Claude Code session:

```
Read PRD.md and CLAUDE.md carefully. Do not write any code yet.

Summarise:
1. What we are building
2. The tech stack and hosting approach
3. Phase 1 tasks
4. The 3 design variations

Then ask me if you have any questions before we begin Phase 1.
```

---

*Matter of Words · PRD v2.0 · March 2026*  
*Words pressed into earth. Made to be held.*

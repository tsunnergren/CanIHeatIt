# CanIHeatIt 🔥

> The definitive guide to reheating any food in any appliance.

A high-performance, SEO-optimized Next.js site targeting Google search traffic for food reheating questions. Built for scale — from 20 guides to 1,000+.

---

## Quick Start

### 1. Install dependencies

```bash
cd caniheitit
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
caniheitit/
├── app/                       # Next.js App Router pages
│   ├── layout.tsx             # Root layout (header, footer, metadata)
│   ├── page.tsx               # Homepage
│   ├── sitemap.ts             # Auto-generated XML sitemap
│   ├── robots.ts              # robots.txt
│   ├── foods/
│   │   ├── page.tsx           # /foods — browse all foods
│   │   └── [food]/page.tsx    # /foods/pizza — all methods for a food
│   ├── methods/
│   │   ├── page.tsx           # /methods — browse all methods
│   │   └── [method]/page.tsx  # /methods/air-fryer — all foods for a method
│   └── reheat/
│       └── [slug]/page.tsx    # /reheat/pizza-in-air-fryer — guide page
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── AdBanner.tsx           # Ad placeholder (replace with AdSense)
│   ├── SearchBar.tsx          # Client-side search
│   ├── FAQAccordion.tsx       # Expandable FAQ
│   ├── TemperatureTable.tsx   # Method comparison table
│   ├── RatingDisplay.tsx      # Crispiness + moisture bars
│   ├── VerdictBadge.tsx       # Excellent / Good / Okay / Poor badge
│   ├── StepsList.tsx          # Numbered steps
│   └── RelatedGuides.tsx      # Related guide cards
├── data/
│   ├── guides.ts              # ← ALL 20 guides live here (add more here)
│   ├── foods.ts               # Food metadata + emoji
│   └── methods.ts             # Method metadata + pros/cons
├── lib/
│   └── utils.ts               # Formatters, color helpers
└── types/
    └── index.ts               # TypeScript types
```

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js.

### Option B — GitHub Integration

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import Git Repository
3. Set environment variable: `NEXT_PUBLIC_SITE_URL=https://caniheitit.com`
4. Deploy

### Environment Variables (Vercel Dashboard)

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://caniheitit.com` (your domain) |

---

## Adding New Guides

All content lives in `data/guides.ts`. To add a new guide:

### 1. Add a new entry to the `guides` array

```typescript
{
  slug: 'burger-in-air-fryer',          // URL: /reheat/burger-in-air-fryer
  food: 'Burger',
  foodSlug: 'burger',
  method: 'Air Fryer',
  methodSlug: 'air-fryer',
  title: 'Can You Reheat a Burger in an Air Fryer?',
  metaDescription: '...',
  quickAnswer: '...',
  verdict: 'good',
  difficulty: 'easy',
  crispinessRating: 4,
  moistureRating: 3,
  bestTemp: '350°F (175°C)',
  bestTime: '3–4 minutes',
  steps: ['Step 1...', 'Step 2...'],
  tips: ['Tip 1...'],
  safetyNotes: ['Safety note...'],
  temperatureTable: [{ method: 'Air Fryer', temperature: '350°F', time: '3–4 min', notes: '...' }],
  faq: [{ question: '...', answer: '...' }],
  relatedSlugs: ['pizza-in-air-fryer'],
  datePublished: '2024-06-01',
  dateModified: '2024-06-01',
}
```

### 2. Add the food to `data/foods.ts` (if new food)

```typescript
{
  slug: 'burger',
  name: 'Burger',
  emoji: '🍔',
  description: '...',
  bestMethod: 'air-fryer',
  methodSlugs: ['air-fryer', 'oven'],
}
```

That is all. The page is automatically:
- Generated at `/reheat/burger-in-air-fryer`
- Listed on `/foods/burger`
- Listed on `/methods/air-fryer`
- Included in the XML sitemap
- Indexed with JSON-LD schema markup

---

## Scaling to 1,000+ Pages

### Content Generation Strategy

The food × method matrix gives you unlimited pages:

| Foods (50) | Methods (10) | Max pages |
|---|---|---|
| 50 foods | 10 methods | 500 pages |
| 100 foods | 10 methods | 1,000 pages |
| 200 foods | 10 methods | 2,000 pages |

**Target food list for expansion:**

Meats: chicken breast, turkey, salmon, tuna, pork chops, ribs, meatballs, bacon, sausage, hot dogs, meatloaf, shrimp, crab cakes

Carbs: bread, rolls, baked potato, sweet potato, mac and cheese, ramen, quinoa, couscous, tortillas, waffles, pancakes, French toast

Leftovers: soup, stew, chili, curry, stir fry, fried rice, pot pie, quiche, egg rolls, spring rolls

Pizza variants: frozen pizza, deep dish pizza, calzone

Snacks: nuggets, onion rings, mozzarella sticks, egg rolls, jalapeño poppers

### Automation Tips

You can generate 100+ guide entries quickly by:
1. Writing a content brief template
2. Using Claude API to generate `data/guides.ts` entries in bulk
3. Reviewing and publishing in batches

### Performance at Scale

- All pages are statically generated (SSG) — zero database queries
- Build time: ~1 second per page on Vercel
- 1,000 pages builds in ~15–20 minutes
- After build: pages serve from CDN edge — sub-100ms globally

---

## SEO Configuration

### Meta tags

Every `/reheat/[slug]` page auto-generates:
- `<title>` — "Can You Reheat Pizza in an Air Fryer? | CanIHeatIt"
- `<meta name="description">` — from `guide.metaDescription`
- Open Graph tags for social sharing
- Canonical URL

### Schema Markup (JSON-LD)

Each guide page includes three schemas:
1. **HowTo** — steps, tool, supply, time
2. **FAQPage** — all FAQ questions/answers
3. **BreadcrumbList** — navigation path

### Sitemap

Auto-generated at `/sitemap.xml` — includes every guide, food, and method page with `lastModified` dates.

---

## Advertising (Google AdSense)

Three ad slots are pre-wired in `components/AdBanner.tsx`:

| Slot | Location | Size |
|---|---|---|
| `top-banner` | Top of every page | 728×90 |
| `in-content` | Mid-content | 336×280 |
| `sidebar` | Right sidebar (desktop) | 300×250 |

### To activate AdSense:

1. Get approved for Google AdSense
2. Add your AdSense script to `app/layout.tsx` (see comment)
3. Replace `AdBanner` placeholder divs with `<ins class="adsbygoogle">` tags
4. Call `(adsbygoogle = window.adsbygoogle || []).push({})`

---

## Bonus: Extension Ideas

### Reheating Calculator
A client component that takes food weight, portion size, and appliance wattage and outputs estimated reheat time. Add as `/calculator`.

### Leftover Storage Guide
A table page showing how long each food lasts in the fridge/freezer before it is unsafe to reheat. Build from a `data/storage.ts` file.

### Food Crispiness Predictor
A fun interactive tool — input a food + method and get a predicted crispiness/moisture score based on your data.

### Reheating Method Comparison
Side-by-side comparison tool: pick a food, see all methods compared in a visual table with ratings.

### Email Newsletter
Weekly "reheating tip of the week" using Resend or Mailchimp — good for building direct audience.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| SSG | Static generation |
| Vercel | Hosting |

---

## License

MIT

import type { Metadata } from 'next'
import Link from 'next/link'
import SearchBar from '@/components/SearchBar'
import AdBanner from '@/components/AdBanner'
import VerdictBadge from '@/components/VerdictBadge'
import { guides } from '@/data/guides'
import { foods } from '@/data/foods'
import { methods } from '@/data/methods'

export const metadata: Metadata = {
  title: 'CanIHeatIt — The Food Reheating Guide',
  description:
    'The ultimate guide to reheating any food safely and deliciously. Step-by-step instructions, temperatures, times, and ratings for every food + appliance combination.',
  alternates: {
    canonical: '/',
  },
}

const FEATURED_GUIDES = [
  'pizza-in-air-fryer',
  'fried-chicken-in-air-fryer',
  'fries-in-air-fryer',
  'rice-in-microwave',
  'steak-in-oven',
  'lasagna-in-oven',
]

export default function HomePage() {
  const featuredGuides = FEATURED_GUIDES.map((slug) =>
    guides.find((g) => g.slug === slug)
  ).filter(Boolean)

  const stats = {
    guides: guides.length,
    foods: foods.length,
    methods: methods.length,
  }

  return (
    <>
      {/* ─── Top Banner Ad ─────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 pt-4">
        <AdBanner slot="top-banner" />
      </div>

      {/* ─── Hero ──────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="text-5xl mb-4">🔥</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Can I Heat It?
          </h1>
          <p className="text-lg sm:text-xl text-orange-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            The definitive guide to reheating any food in any appliance —
            with exact temperatures, times, and step-by-step instructions.
          </p>
          <SearchBar />
          <p className="mt-4 text-orange-200 text-sm">
            Try: &ldquo;pizza air fryer&rdquo;, &ldquo;rice microwave&rdquo;, &ldquo;fried chicken oven&rdquo;
          </p>
        </div>
      </section>

      {/* ─── Stats ─────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div>
              <div className="text-2xl font-extrabold text-orange-500">{stats.guides}+</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Guides</div>
            </div>
            <div className="w-px h-8 bg-gray-200 hidden sm:block" />
            <div>
              <div className="text-2xl font-extrabold text-orange-500">{stats.foods}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Foods</div>
            </div>
            <div className="w-px h-8 bg-gray-200 hidden sm:block" />
            <div>
              <div className="text-2xl font-extrabold text-orange-500">{stats.methods}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Methods</div>
            </div>
            <div className="w-px h-8 bg-gray-200 hidden sm:block" />
            <div>
              <div className="text-2xl font-extrabold text-orange-500">100%</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Free</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {/* ─── Popular Foods ───────────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Popular Foods</h2>
            <Link
              href="/foods"
              className="text-sm font-medium text-orange-600 hover:text-orange-700"
            >
              Browse all →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {foods.map((food) => (
              <Link
                key={food.slug}
                href={`/foods/${food.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-2">{food.emoji}</div>
                <div className="text-sm font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                  {food.name}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {food.methodSlugs.length} method{food.methodSlugs.length !== 1 ? 's' : ''}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── In-content Ad ───────────────────────────────────────────── */}
        <AdBanner slot="in-content" />

        {/* ─── Methods ─────────────────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Reheating Methods</h2>
            <Link
              href="/methods"
              className="text-sm font-medium text-orange-600 hover:text-orange-700"
            >
              Compare all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {methods.map((method) => (
              <Link
                key={method.slug}
                href={`/methods/${method.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3">{method.emoji}</div>
                <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-1">
                  {method.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">{method.tagline}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── Featured Guides ─────────────────────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Popular Guides</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredGuides.map((guide) => {
              if (!guide) return null
              const foodEmoji = foods.find((f) => f.slug === guide.foodSlug)?.emoji ?? '🍽️'
              return (
                <Link
                  key={guide.slug}
                  href={`/reheat/${guide.slug}`}
                  className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="text-3xl">{foodEmoji}</span>
                    <VerdictBadge verdict={guide.verdict} size="sm" />
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors mb-2 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-3 leading-relaxed line-clamp-2">
                    {guide.quickAnswer}
                  </p>
                  <div className="flex gap-3 text-xs text-gray-400">
                    <span>🌡️ {guide.bestTemp}</span>
                    <span>⏱ {guide.bestTime}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* ─── How it works ────────────────────────────────────────────── */}
        <section className="bg-orange-50 rounded-2xl p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            How CanIHeatIt Works
          </h2>
          <p className="text-gray-600 text-center mb-8 text-sm">
            Every guide follows the same proven structure.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: '🔍', title: 'Search your food', desc: 'Find your food and the appliance you have available.' },
              { icon: '📋', title: 'Follow the steps', desc: 'Step-by-step instructions with exact temperatures and times.' },
              { icon: '✅', title: 'Eat safely', desc: 'Safety notes and tips to keep your food tasting great.' },
            ].map(({ icon, title, desc }) => (
              <div key={title}>
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  )
}

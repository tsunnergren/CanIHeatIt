import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { foods, getFoodBySlug } from '@/data/foods'
import { getGuidesByFood } from '@/data/guides'
import VerdictBadge from '@/components/VerdictBadge'
import AdBanner from '@/components/AdBanner'

interface Props {
  params: { food: string }
}

export async function generateStaticParams() {
  return foods.map((f) => ({ food: f.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const food = getFoodBySlug(params.food)
  if (!food) return {}
  return {
    title: `How to Reheat ${food.name} — All Methods`,
    description: `The best ways to reheat ${food.name.toLowerCase()}. Compare air fryer, microwave, oven, and stovetop methods — with temperatures, times, and step-by-step instructions.`,
    alternates: { canonical: `/foods/${food.slug}` },
  }
}

export default function FoodPage({ params }: Props) {
  const food = getFoodBySlug(params.food)
  if (!food) notFound()

  const foodGuides = getGuidesByFood(food.slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `How to Reheat ${food.name}`,
    description: food.description,
    url: `https://caniheitit.com/foods/${food.slug}`,
    hasPart: foodGuides.map((g) => ({
      '@type': 'HowTo',
      name: g.title,
      url: `https://caniheitit.com/reheat/${g.slug}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/foods" className="hover:text-orange-600">Foods</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{food.name}</span>
        </nav>

        {/* Hero */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{food.emoji}</span>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">
              How to Reheat {food.name}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {foodGuides.length} reheating method{foodGuides.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed mb-10">{food.description}</p>

        <AdBanner slot="in-content" className="mb-10" />

        {/* Guides grid */}
        <h2 className="text-xl font-bold text-gray-900 mb-5">
          All Reheating Methods for {food.name}
        </h2>

        <div className="space-y-4">
          {foodGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/reheat/${guide.slug}`}
              className="group block bg-white border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3 line-clamp-2">
                    {guide.quickAnswer}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                    <span>🌡️ {guide.bestTemp}</span>
                    <span>⏱ {guide.bestTime}</span>
                    <span className={`px-2 py-0.5 rounded-full ${
                      guide.difficulty === 'easy'
                        ? 'bg-green-100 text-green-700'
                        : guide.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {guide.difficulty}
                    </span>
                  </div>
                </div>
                <VerdictBadge verdict={guide.verdict} size="sm" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

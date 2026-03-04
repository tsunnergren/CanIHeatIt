import type { Metadata } from 'next'
import Link from 'next/link'
import { foods } from '@/data/foods'
import { guides } from '@/data/guides'

export const metadata: Metadata = {
  title: 'Browse Foods — Reheating Guides by Food',
  description:
    'Browse reheating guides by food. Find the best way to reheat pizza, fried chicken, rice, pasta, steak, fries, and more.',
  alternates: { canonical: '/foods' },
}

export default function FoodsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-orange-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Foods</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
        Reheating Guides by Food
      </h1>
      <p className="text-gray-600 mb-10 max-w-2xl">
        Choose a food below to see all available reheating guides — with
        temperatures, times, and step-by-step instructions for every appliance.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food) => {
          const foodGuides = guides.filter((g) => g.foodSlug === food.slug)
          return (
            <Link
              key={food.slug}
              href={`/foods/${food.slug}`}
              className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4 mb-3">
                <span className="text-4xl">{food.emoji}</span>
                <div>
                  <h2 className="font-bold text-xl text-gray-900 group-hover:text-orange-600 transition-colors">
                    {food.name}
                  </h2>
                  <span className="text-xs text-gray-400">
                    {foodGuides.length} guide{foodGuides.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {food.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {foodGuides.map((guide) => (
                  <span
                    key={guide.slug}
                    className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full border border-orange-100"
                  >
                    {guide.method}
                  </span>
                ))}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { methods, getMethodBySlug } from '@/data/methods'
import { getGuidesByMethod } from '@/data/guides'
import { foods } from '@/data/foods'
import VerdictBadge from '@/components/VerdictBadge'
import AdBanner from '@/components/AdBanner'

interface Props {
  params: { method: string }
}

export async function generateStaticParams() {
  return methods.map((m) => ({ method: m.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const method = getMethodBySlug(params.method)
  if (!method) return {}
  return {
    title: `${method.name} Reheating Guides — Every Food`,
    description: `All reheating guides for the ${method.name.toLowerCase()}. Temperatures, times, and step-by-step instructions for every food you can reheat in a ${method.name.toLowerCase()}.`,
    alternates: { canonical: `/methods/${method.slug}` },
  }
}

export default function MethodPage({ params }: Props) {
  const method = getMethodBySlug(params.method)
  if (!method) notFound()

  const methodGuides = getGuidesByMethod(method.slug)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-orange-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/methods" className="hover:text-orange-600">Methods</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{method.name}</span>
      </nav>

      {/* Hero */}
      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">{method.emoji}</span>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Reheating with the {method.name}
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">{method.tagline}</p>
        </div>
      </div>

      <p className="text-gray-600 leading-relaxed mb-6">{method.description}</p>

      {/* Pros & Cons */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-semibold text-green-800 mb-3 text-sm">Pros</h3>
          <ul className="space-y-2">
            {method.pros.map((pro) => (
              <li key={pro} className="text-sm text-green-700 flex gap-2">
                <span>✓</span>{pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="font-semibold text-red-800 mb-3 text-sm">Cons</h3>
          <ul className="space-y-2">
            {method.cons.map((con) => (
              <li key={con} className="text-sm text-red-700 flex gap-2">
                <span>✗</span>{con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AdBanner slot="in-content" className="mb-10" />

      {/* Guides */}
      <h2 className="text-xl font-bold text-gray-900 mb-5">
        All Foods You Can Reheat in a {method.name}
      </h2>

      <div className="space-y-4">
        {methodGuides.map((guide) => {
          const food = foods.find((f) => f.slug === guide.foodSlug)
          return (
            <Link
              key={guide.slug}
              href={`/reheat/${guide.slug}`}
              className="group block bg-white border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <span className="text-2xl">{food?.emoji ?? '🍽️'}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-1">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">
                      {guide.quickAnswer}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                      <span>🌡️ {guide.bestTemp}</span>
                      <span>⏱ {guide.bestTime}</span>
                    </div>
                  </div>
                </div>
                <VerdictBadge verdict={guide.verdict} size="sm" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

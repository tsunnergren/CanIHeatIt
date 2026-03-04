import type { Metadata } from 'next'
import Link from 'next/link'
import { methods } from '@/data/methods'
import { guides } from '@/data/guides'

export const metadata: Metadata = {
  title: 'Reheating Methods — Air Fryer, Microwave, Oven & Stovetop',
  description:
    'Compare the best reheating methods: air fryer, microwave, oven, and stovetop. Learn which appliance works best for each food type.',
  alternates: { canonical: '/methods' },
}

export default function MethodsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-orange-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Methods</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
        Reheating Methods Compared
      </h1>
      <p className="text-gray-600 mb-10 max-w-2xl">
        Not all appliances are equal. Choose the right tool for the job — browse by method to find all supported foods.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {methods.map((method) => {
          const methodGuides = guides.filter((g) => g.methodSlug === method.slug)
          return (
            <Link
              key={method.slug}
              href={`/methods/${method.slug}`}
              className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{method.emoji}</span>
                <div>
                  <h2 className="font-bold text-xl text-gray-900 group-hover:text-orange-600 transition-colors">
                    {method.name}
                  </h2>
                  <span className="text-xs text-gray-400 font-medium">{method.tagline}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {method.description}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <p className="text-xs font-semibold text-green-700 mb-1">Pros</p>
                  <ul className="space-y-1">
                    {method.pros.slice(0, 2).map((pro) => (
                      <li key={pro} className="text-xs text-gray-600 flex gap-1">
                        <span className="text-green-500">+</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-red-600 mb-1">Cons</p>
                  <ul className="space-y-1">
                    {method.cons.slice(0, 2).map((con) => (
                      <li key={con} className="text-xs text-gray-600 flex gap-1">
                        <span className="text-red-400">−</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-xs text-orange-600 font-medium">
                {methodGuides.length} food guide{methodGuides.length !== 1 ? 's' : ''} →
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

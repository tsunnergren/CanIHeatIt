'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { guides } from '@/data/guides'
import { foods } from '@/data/foods'

export default function SearchBar() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (q.length < 2) return []

    // Match against guide titles and food names
    const guideMatches = guides.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.food.toLowerCase().includes(q) ||
        g.method.toLowerCase().includes(q) ||
        g.slug.includes(q.replace(/\s+/g, '-'))
    )

    const foodMatches = foods.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.slug.includes(q.replace(/\s+/g, '-'))
    )

    return { guides: guideMatches.slice(0, 5), foods: foodMatches.slice(0, 3) }
  }, [query])

  const hasResults =
    query.length >= 2 &&
    results &&
    (results.guides.length > 0 || results.foods.length > 0)

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
          🔍
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: pizza, air fryer, fried chicken..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white shadow-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 text-base"
          aria-label="Search reheating guides"
        />
      </div>

      {/* Dropdown results */}
      {hasResults && results && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-gray-200 shadow-lg z-50 overflow-hidden">
          {results.guides.length > 0 && (
            <div>
              <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">
                Guides
              </div>
              {results.guides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/reheat/${g.slug}`}
                  onClick={() => setQuery('')}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors border-b border-gray-100 last:border-0"
                >
                  <span className="text-base">🔥</span>
                  <div>
                    <div className="text-sm font-medium text-gray-800">{g.title}</div>
                    <div className="text-xs text-gray-500">
                      {g.bestTemp} · {g.bestTime}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {results.foods.length > 0 && (
            <div>
              <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">
                Foods
              </div>
              {results.foods.map((f) => (
                <Link
                  key={f.slug}
                  href={`/foods/${f.slug}`}
                  onClick={() => setQuery('')}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors"
                >
                  <span className="text-base">{f.emoji}</span>
                  <span className="text-sm font-medium text-gray-800">
                    {f.name} — all methods
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {query.length >= 2 && !hasResults && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-gray-200 shadow-lg z-50 px-4 py-4 text-sm text-gray-500">
          No guides found for &ldquo;{query}&rdquo;. Try &ldquo;pizza&rdquo; or &ldquo;air fryer&rdquo;.
        </div>
      )}
    </div>
  )
}

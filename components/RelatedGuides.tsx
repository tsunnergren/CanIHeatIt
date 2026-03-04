import Link from 'next/link'
import type { ReheatGuide } from '@/types'
import VerdictBadge from './VerdictBadge'

interface Props {
  guides: ReheatGuide[]
}

export default function RelatedGuides({ guides }: Props) {
  if (guides.length === 0) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {guides.map((guide) => (
        <Link
          key={guide.slug}
          href={`/reheat/${guide.slug}`}
          className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-orange-300 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <span className="text-2xl">{getFoodEmoji(guide.foodSlug)}</span>
            <VerdictBadge verdict={guide.verdict} size="sm" />
          </div>
          <h3 className="font-semibold text-gray-900 text-sm group-hover:text-orange-600 transition-colors leading-snug mb-1">
            {guide.title}
          </h3>
          <p className="text-xs text-gray-500">
            {guide.bestTemp} · {guide.bestTime}
          </p>
        </Link>
      ))}
    </div>
  )
}

// Inline emoji map to avoid circular import
function getFoodEmoji(slug: string): string {
  const map: Record<string, string> = {
    pizza: '🍕',
    'fried-chicken': '🍗',
    rice: '🍚',
    pasta: '🍝',
    lasagna: '🫕',
    steak: '🥩',
    fries: '🍟',
    dumplings: '🥟',
    fish: '🐟',
    noodles: '🍜',
  }
  return map[slug] ?? '🍽️'
}

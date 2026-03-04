import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { guides, getGuideBySlug, getAllSlugs, getRelatedGuides } from '@/data/guides'
import { getFoodBySlug } from '@/data/foods'
import { getMethodBySlug } from '@/data/methods'
import { verdictBgColor, verdictIcon, verdictLabel, difficultyLabel, difficultyColor, formatDate } from '@/lib/utils'
import VerdictBadge from '@/components/VerdictBadge'
import TemperatureTable from '@/components/TemperatureTable'
import FAQAccordion from '@/components/FAQAccordion'
import RelatedGuides from '@/components/RelatedGuides'
import RatingDisplay from '@/components/RatingDisplay'
import StepsList from '@/components/StepsList'
import AdBanner from '@/components/AdBanner'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug)
  if (!guide) return {}
  return {
    title: guide.title,
    description: guide.metaDescription,
    alternates: { canonical: `/reheat/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      type: 'article',
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
    },
  }
}

export default function ReheatGuidePage({ params }: Props) {
  const guide = getGuideBySlug(params.slug)
  if (!guide) notFound()

  const food = getFoodBySlug(guide.foodSlug)
  const method = getMethodBySlug(guide.methodSlug)
  const related = getRelatedGuides(guide.slug)

  // ─── JSON-LD: HowTo + FAQPage + BreadcrumbList ─────────────────────────
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: guide.title,
      description: guide.metaDescription,
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      image: [],
      totalTime: `PT${guide.bestTime.replace(/[^0-9]/g, '')}M`,
      supply: [{ '@type': 'HowToSupply', name: guide.food }],
      tool: [{ '@type': 'HowToTool', name: guide.method }],
      step: guide.steps.map((text, i) => ({
        '@type': 'HowToStep',
        name: `Step ${i + 1}`,
        text,
        position: i + 1,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://caniheitit.com' },
        { '@type': 'ListItem', position: 2, name: guide.food, item: `https://caniheitit.com/foods/${guide.foodSlug}` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: `https://caniheitit.com/reheat/${guide.slug}` },
      ],
    },
  ]

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* ─── Top Banner Ad ─────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 pt-4">
        <AdBanner slot="top-banner" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ─── Breadcrumb ──────────────────────────────────────────────── */}
        <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/foods/${guide.foodSlug}`} className="hover:text-orange-600">
            {guide.food}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 truncate">{guide.method}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* ─── Main content ──────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-10">

            {/* ─── Title + meta ──────────────────────────────────────── */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{food?.emoji ?? '🍽️'}</span>
                <span className="text-4xl">{method?.emoji ?? '🔥'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                {guide.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <VerdictBadge verdict={guide.verdict} size="md" />
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColor(guide.difficulty)}`}
                >
                  {difficultyLabel(guide.difficulty)}
                </span>
                <span>Updated {formatDate(guide.dateModified)}</span>
              </div>
            </div>

            {/* ─── Quick Answer ──────────────────────────────────────── */}
            <section>
              <div
                className={`rounded-xl border-2 p-5 ${verdictBgColor(guide.verdict)}`}
                id="quick-answer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{verdictIcon(guide.verdict)}</span>
                  <h2 className="font-bold text-gray-900 text-lg">
                    Quick Answer — {verdictLabel(guide.verdict)}
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed">{guide.quickAnswer}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <span>🌡️</span>
                    <span>Temperature:</span>
                    <span className="font-mono font-bold text-orange-700">{guide.bestTemp}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <span>⏱</span>
                    <span>Time:</span>
                    <span className="font-bold text-orange-700">{guide.bestTime}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── In-content Ad ─────────────────────────────────────── */}
            <AdBanner slot="in-content" />

            {/* ─── Step-by-step Instructions ─────────────────────────── */}
            <section id="steps">
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Step-by-Step Instructions
              </h2>
              <StepsList steps={guide.steps} />
            </section>

            {/* ─── Temperature + Time Table ──────────────────────────── */}
            <section id="temperature-table">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Temperature &amp; Time Comparison
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                ★ = recommended method for this food
              </p>
              <TemperatureTable
                rows={guide.temperatureTable}
                highlightMethod={guide.method}
              />
            </section>

            {/* ─── Tips ──────────────────────────────────────────────── */}
            <section id="tips">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Tips for the Best Results
              </h2>
              <ul className="space-y-3">
                {guide.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-orange-500 mt-0.5 flex-shrink-0">💡</span>
                    <span className="text-gray-700 leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* ─── Safety Notes ──────────────────────────────────────── */}
            {guide.safetyNotes.length > 0 && (
              <section id="safety">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Safety Notes
                </h2>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-3">
                  {guide.safetyNotes.map((note, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-amber-500 flex-shrink-0 mt-0.5">⚠️</span>
                      <p className="text-amber-900 text-sm leading-relaxed">{note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ─── FAQ ───────────────────────────────────────────────── */}
            <section id="faq">
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Frequently Asked Questions
              </h2>
              <FAQAccordion faqs={guide.faq} />
            </section>

            {/* ─── Related Guides ────────────────────────────────────── */}
            {related.length > 0 && (
              <section id="related">
                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  Related Guides
                </h2>
                <RelatedGuides guides={related} />
              </section>
            )}

          </div>

          {/* ─── Sidebar ───────────────────────────────────────────────── */}
          <aside className="hidden lg:block space-y-6 pt-2">

            {/* Summary card */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Guide Summary</h3>

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between">
                  <span className="text-gray-500">Food</span>
                  <span className="font-medium">{food?.emoji} {guide.food}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Method</span>
                  <span className="font-medium">{method?.emoji} {guide.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Temperature</span>
                  <span className="font-mono font-bold text-orange-600">{guide.bestTemp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time</span>
                  <span className="font-bold text-orange-600">{guide.bestTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Verdict</span>
                  <VerdictBadge verdict={guide.verdict} size="sm" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Difficulty</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${difficultyColor(guide.difficulty)}`}>
                    {difficultyLabel(guide.difficulty)}
                  </span>
                </div>
              </div>

              <RatingDisplay
                crispinessRating={guide.crispinessRating}
                moistureRating={guide.moistureRating}
              />

              {/* Jump links */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-2">Jump to</p>
                <div className="space-y-1">
                  {[
                    ['#quick-answer', 'Quick Answer'],
                    ['#steps', 'Step-by-Step'],
                    ['#temperature-table', 'Temp Table'],
                    ['#tips', 'Tips'],
                    ['#safety', 'Safety Notes'],
                    ['#faq', 'FAQ'],
                  ].map(([href, label]) => (
                    <a
                      key={href}
                      href={href}
                      className="block text-sm text-gray-600 hover:text-orange-600 transition-colors py-0.5"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Ad */}
            <AdBanner slot="sidebar" />

            {/* More guides for this food */}
            {food && (
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">
                  More {food.name} Guides
                </h3>
                <ul className="space-y-2">
                  {guides
                    .filter((g) => g.foodSlug === guide.foodSlug && g.slug !== guide.slug)
                    .map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={`/reheat/${g.slug}`}
                          className="text-sm text-gray-600 hover:text-orange-600 transition-colors"
                        >
                          {g.method} →
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}

          </aside>
        </div>
      </div>
    </>
  )
}

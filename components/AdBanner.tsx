'use client'

/**
 * AdBanner — placeholder for display advertising.
 *
 * To activate:
 *  1. Install Google AdSense: add the <script> to app/layout.tsx
 *  2. Replace the placeholder divs below with <ins class="adsbygoogle"> tags
 *  3. Call (adsbygoogle = window.adsbygoogle || []).push({})
 */

type AdSlot = 'top-banner' | 'in-content' | 'sidebar'

interface AdBannerProps {
  slot: AdSlot
  className?: string
}

const slotConfig: Record<AdSlot, { label: string; height: string }> = {
  'top-banner': { label: 'Top Banner Ad (728×90)', height: 'h-24' },
  'in-content': { label: 'In-Content Ad (336×280)', height: 'h-32' },
  'sidebar': { label: 'Sidebar Ad (300×250)', height: 'h-64' },
}

export default function AdBanner({ slot, className = '' }: AdBannerProps) {
  const config = slotConfig[slot]

  return (
    <div
      className={`bg-gray-100 border border-dashed border-gray-300 rounded-lg flex items-center justify-center ${config.height} ${className}`}
      aria-hidden="true"
    >
      <span className="text-xs text-gray-400 font-medium">{config.label}</span>
    </div>
  )
}

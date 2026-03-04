import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static export option — uncomment for pure static hosting
  // output: 'export',

  // Strict mode for better development experience
  reactStrictMode: true,

  // Compress output
  compress: true,

  // Image optimization settings
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Custom headers for caching static pages
  async headers() {
    return [
      {
        source: '/reheat/:slug',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
}

export default nextConfig

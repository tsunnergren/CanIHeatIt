import type { MetadataRoute } from 'next'
import { guides } from '@/data/guides'
import { foods } from '@/data/foods'
import { methods } from '@/data/methods'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://caniheitit.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/foods`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/methods`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  const foodRoutes: MetadataRoute.Sitemap = foods.map((food) => ({
    url: `${BASE_URL}/foods/${food.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const methodRoutes: MetadataRoute.Sitemap = methods.map((method) => ({
    url: `${BASE_URL}/methods/${method.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}/reheat/${guide.slug}`,
    lastModified: new Date(guide.dateModified),
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  return [...staticRoutes, ...foodRoutes, ...methodRoutes, ...guideRoutes]
}

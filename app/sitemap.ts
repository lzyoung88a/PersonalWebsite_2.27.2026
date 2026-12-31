import type { MetadataRoute } from 'next'
import { SITE_URL } from './data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/art',
    '/projects/mind-adaptive-space',
    '/projects/seasonal-perception',
    '/projects/doclens',
    '/projects/textscape',
  ]
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date('2026-12-31'),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))
}

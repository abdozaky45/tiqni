import type { MetadataRoute } from 'next'
import { locales } from '@/i18n/config'
import type { Post, Project } from '@tiqni/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

async function safeFetch<T>(url: string): Promise<T[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 300 } })
    if (!res.ok) return []
    return (await res.json()) as T[]
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    safeFetch<Post>(`${API_URL}/posts`),
    safeFetch<Project>(`${API_URL}/projects`),
  ])

  const out: MetadataRoute.Sitemap = []

  // hreflang alternates linking the Arabic and English variants of a path.
  const langs = (path: string) => ({
    languages: { ar: `${SITE_URL}/ar${path}`, en: `${SITE_URL}/en${path}` },
  })

  const staticRoutes = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/services/web', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: '/services/mobile', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: '/services/marketing', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: '/services/consulting', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  for (const locale of locales) {
    for (const r of staticRoutes) {
      out.push({
        url: `${SITE_URL}/${locale}${r.path}`,
        changeFrequency: r.changeFrequency,
        priority: r.priority,
        alternates: langs(r.path),
      })
    }
    posts.forEach((p) => {
      out.push({
        url: `${SITE_URL}/${locale}/blog/${p.slug}`,
        lastModified: p.publishedAt || p.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: langs(`/blog/${p.slug}`),
      })
    })
    projects
      .filter((p) => p.slug)
      .forEach((p) => {
        out.push({
          url: `${SITE_URL}/${locale}/projects/${p.slug}`,
          lastModified: p.updatedAt,
          changeFrequency: 'monthly',
          priority: 0.7,
          alternates: langs(`/projects/${p.slug}`),
        })
      })
  }

  return out
}

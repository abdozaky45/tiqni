import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { pick } from '@/lib/i18n-pick'
import type { Locale, Post } from '@tiqni/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

async function getPosts(): Promise<Post[]> {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/posts`, { next: { revalidate: 60 } })
    if (!res.ok) return []
    return (await res.json()) as Post[]
  } catch {
    return []
  }
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blog' })
  const url = `${SITE_URL}/${locale}/blog`
  return {
    title: t('title'),
    description: t('metaDescription'),
    alternates: {
      canonical: url,
      languages: { ar: `${SITE_URL}/ar/blog`, en: `${SITE_URL}/en/blog` },
    },
    openGraph: {
      type: 'website',
      url,
      title: t('title'),
      description: t('metaDescription'),
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('metaDescription'),
    },
  }
}

export default async function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations('blog')
  const posts = await getPosts()
  const loc = locale as Locale
  return (
    <div className="container py-16 md:py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">{t('title')}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t('subtitle')}</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">{t('empty')}</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const title = pick(p.title, loc)
            const excerpt = pick(p.excerpt, loc)
            return (
              <Link
                key={p._id}
                href={`/${locale}/blog/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-elevated focus-ring"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={p.coverImage}
                    alt={title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-semibold leading-snug transition-colors group-hover:text-primary">{title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{excerpt}</p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

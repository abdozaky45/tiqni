import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { ShareButtons } from '@/components/site/share-buttons'
import { pick } from '@/lib/i18n-pick'
import type { Locale, Post } from '@tiqni/types'

export const dynamic = 'force-dynamic'

async function getPost(slug: string): Promise<Post | null> {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/posts/${slug}`, { next: { revalidate: 60 } })
    if (!res.ok) return null
    return (await res.json()) as Post
  } catch {
    return null
  }
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

interface Props {
  params: { slug: string; locale: string }
}

export async function generateMetadata({ params }: Props) {
  const post = await getPost(params.slug)
  if (!post) return { title: 'Post' }
  const locale = params.locale as Locale
  const title = pick(post.title, locale)
  const excerpt = pick(post.excerpt, locale)
  const url = `${SITE_URL}/${params.locale}/blog/${post.slug}`
  return {
    title,
    description: excerpt,
    alternates: {
      canonical: url,
      languages: {
        ar: `${SITE_URL}/ar/blog/${post.slug}`,
        en: `${SITE_URL}/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title,
      description: excerpt,
      type: 'article',
      url,
      publishedTime: post.publishedAt,
      images: [post.coverImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: excerpt,
      images: [post.coverImage],
    },
  }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug)
  if (!post) notFound()
  const t = await getTranslations('blog')
  const tc = await getTranslations('common')
  const locale = params.locale as Locale

  const title = pick(post.title, locale)
  const excerpt = pick(post.excerpt, locale)
  const content = pick(post.content, locale)

  const url = `${SITE_URL}/${params.locale}/blog/${post.slug}`
  const brandName = tc('brand')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: params.locale,
    author: { '@type': 'Organization', name: brandName },
    publisher: { '@type': 'Organization', name: brandName },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }

  return (
    <article className="container max-w-3xl py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
      <p className="mt-4 text-muted-foreground">{excerpt}</p>
      <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-xl bg-muted">
        <Image
          src={post.coverImage}
          alt={title}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>
      <div
        className="prose prose-lg max-w-none leading-loose [&_a]:text-primary"
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <div className="mt-10 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>

      <ShareButtons url={url} title={title} label={t('share')} copyLabel={t('copyLink')} />

      <div className="mt-10 border-t pt-6">
        <Link href={`/${params.locale}/blog`} className="text-sm text-muted-foreground hover:text-primary">
          {t('back')}
        </Link>
      </div>
    </article>
  )
}

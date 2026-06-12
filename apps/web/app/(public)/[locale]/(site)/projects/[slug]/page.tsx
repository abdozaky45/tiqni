import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { ExternalLink, Github, Target, Lightbulb, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { pick } from '@/lib/i18n-pick'
import { cn } from '@/lib/utils'
import { SPECIALTY_DOT } from '@/lib/specialty'
import type { Locale, Project } from '@tiqni/types'

export const dynamic = 'force-dynamic'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

async function getProject(slug: string): Promise<Project | null> {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/projects/${slug}`, { next: { revalidate: 60 } })
    if (!res.ok) return null
    return (await res.json()) as Project
  } catch {
    return null
  }
}

interface Props {
  params: { slug: string; locale: string }
}

export async function generateMetadata({ params }: Props) {
  const p = await getProject(params.slug)
  if (!p) return { title: 'Project' }
  const locale = params.locale as Locale
  const title = pick(p.title, locale)
  const description = pick(p.description, locale)
  const url = `${SITE_URL}/${params.locale}/projects/${p.slug}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ar: `${SITE_URL}/ar/projects/${p.slug}`,
        en: `${SITE_URL}/en/projects/${p.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      images: [p.image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [p.image],
    },
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const p = await getProject(params.slug)
  if (!p) notFound()
  const t = await getTranslations('projects')
  const td = await getTranslations('dev')
  const locale = params.locale as Locale

  const categoryLabel = (() => {
    switch (p.category) {
      case 'web': return t('filterWeb')
      case 'mobile': return t('filterMobile')
      case 'ecommerce': return t('filterEcommerce')
      default: return t('filterOther')
    }
  })()

  const title = pick(p.title, locale)
  const description = pick(p.description, locale)
  const clientName = pick(p.clientName, locale)
  const challenge = pick(p.challenge, locale)
  const solution = pick(p.solution, locale)
  const results = pick(p.results, locale)
  const longContent = pick(p.longContent, locale)

  return (
    <article>
      <div className="relative aspect-[21/9] w-full overflow-hidden bg-muted">
        <Image
          src={p.image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="container max-w-4xl -mt-20 relative pb-16">
        <div className="rounded-2xl border bg-card p-8 shadow-lg md:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{categoryLabel}</Badge>
            {p.stackType && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-foreground ring-1 ring-border">
                <span className={cn('h-1.5 w-1.5 rounded-full', SPECIALTY_DOT[p.stackType])} />
                {td(p.stackType)}
              </span>
            )}
            {clientName && (
              <span className="text-sm text-muted-foreground">
                {t('client')}: {clientName}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-loose">{description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span key={tag} className="rounded bg-secondary px-3 py-1 text-xs">
                {tag}
              </span>
            ))}
          </div>

          {(p.liveUrl || p.repoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.liveUrl && (
                <Button asChild size="lg">
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    {t('visitFull')}
                  </a>
                </Button>
              )}
              {p.repoUrl && (
                <Button asChild size="lg" variant="outline">
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    {t('code')}
                  </a>
                </Button>
              )}
            </div>
          )}

          {(challenge || solution || results) && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {challenge && (
                <div className="rounded-xl border bg-background p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold">{t('challenge')}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{challenge}</p>
                </div>
              )}
              {solution && (
                <div className="rounded-xl border bg-background p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold">{t('solution')}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{solution}</p>
                </div>
              )}
              {results && (
                <div className="rounded-xl border bg-background p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold">{t('results')}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{results}</p>
                </div>
              )}
            </div>
          )}

          {longContent && (
            <div
              className="prose prose-lg mt-10 max-w-none leading-loose [&_a]:text-primary"
              dangerouslySetInnerHTML={{ __html: longContent }}
            />
          )}

          {p.gallery && p.gallery.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl font-semibold">{t('gallery')}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {p.gallery.map((src, i) => (
                  <div key={i} className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={src}
                      alt={`${title} — ${i + 1}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
            <Link
              href={`/${params.locale}#projects`}
              className="text-sm text-muted-foreground transition hover:text-primary"
            >
              {t('back')}
            </Link>
            <Button asChild>
              <Link href={`/${params.locale}#contact`}>{t('startYours')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

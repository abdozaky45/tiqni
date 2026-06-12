'use client'
import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { ExternalLink, Github, FolderOpen } from 'lucide-react'
import { api } from '@/lib/api'
import { pick } from '@/lib/i18n-pick'
import { cn } from '@/lib/utils'
import { SPECIALTY_DOT } from '@/lib/specialty'
import { Badge } from '@/components/ui/badge'
import { BrowserFrame, frameUrl } from '@/components/site/browser-frame'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/site/section-heading'
import { Skeleton } from '@/components/ui/skeleton'
import type { Locale, Project, ProjectCategory } from '@tiqni/types'

function ProjectSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="mt-2 h-9 w-full rounded-md" />
      </div>
    </div>
  )
}

export function Projects() {
  const t = useTranslations('projects')
  const td = useTranslations('dev')
  const tn = useTranslations('nav')
  const locale = useLocale() as Locale

  const CATEGORIES: { value: 'all' | ProjectCategory; label: string }[] = [
    { value: 'all', label: t('filterAll') },
    { value: 'web', label: t('filterWeb') },
    { value: 'mobile', label: t('filterMobile') },
    { value: 'ecommerce', label: t('filterEcommerce') },
    { value: 'other', label: t('filterOther') },
  ]

  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    api
      .get<Project[]>('/projects')
      .then((r) => setProjects(r.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter],
  )
  const visible = showAll ? filtered : filtered.slice(0, 6)

  return (
    <section id="projects" className="bg-secondary/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`focus-ring rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
                filter === c.value
                  ? 'border-primary bg-primary text-primary-foreground shadow-soft'
                  : 'border-border bg-card text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-dashed border-border bg-card/60 px-8 py-12 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/15">
              <FolderOpen className="h-7 w-7" />
            </span>
            <p className="mt-5 font-medium text-muted-foreground">{t('empty')}</p>
            <Button asChild className="mt-6">
              <Link href={`/${locale}#contact`}>{tn('cta')}</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <motion.article
                key={p._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
              >
                <BrowserFrame url={frameUrl(p.liveUrl)}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <Image
                      src={p.image}
                      alt={pick(p.title, locale)}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {p.stackType && (
                      <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground ring-1 ring-border backdrop-blur">
                        <span className={cn('h-1.5 w-1.5 rounded-full', SPECIALTY_DOT[p.stackType])} />
                        {td(p.stackType)}
                      </span>
                    )}
                  </div>
                </BrowserFrame>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{pick(p.title, locale)}</h3>
                    <Badge>{CATEGORIES.find((c) => c.value === p.category)?.label}</Badge>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{pick(p.description, locale)}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    {p.slug ? (
                      <Button asChild size="sm" className="flex-1">
                        <Link href={`/${locale}/projects/${p.slug}`}>{t('details')}</Link>
                      </Button>
                    ) : p.liveUrl ? (
                      <Button asChild size="sm" className="flex-1">
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          {t('visit')}
                        </a>
                      </Button>
                    ) : null}
                    {p.slug && p.liveUrl && (
                      <Button asChild size="icon" variant="outline" aria-label={t('visit')}>
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {p.repoUrl && (
                      <Button asChild size="icon" variant="outline" aria-label={t('code')}>
                        <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filtered.length > 6 && (
          <div className="mt-10 flex justify-center">
            <Button variant="outline" onClick={() => setShowAll((v) => !v)}>
              {showAll ? t('showLess') : t('showAll')}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

'use client'
import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ChevronDown } from 'lucide-react'
import { api } from '@/lib/api'
import { pick } from '@/lib/i18n-pick'
import { SectionHeading } from '@/components/site/section-heading'
import { Skeleton } from '@/components/ui/skeleton'
import type { Faq, Locale } from '@tiqni/types'

export function FaqSection() {
  const t = useTranslations('faq')
  const locale = useLocale() as Locale
  const [items, setItems] = useState<Faq[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Faq[]>('/faqs')
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="py-24 md:py-32">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
          <div className="mt-12 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="rounded-xl border bg-card shadow-soft">
                <div className="flex items-center justify-between gap-4 p-5">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-5 w-5 shrink-0 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (items.length === 0) return null

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        <div className="mt-12 space-y-3">
          {items.map((q) => {
            const isOpen = openId === q._id
            return (
              <div
                key={q._id}
                className={`overflow-hidden rounded-xl border bg-card shadow-soft transition-all duration-200 ${
                  isOpen ? 'border-primary/30 shadow-card' : 'hover:border-primary/20'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : q._id)}
                  className="focus-ring-inset flex w-full items-center justify-between gap-4 rounded-xl p-5 text-start font-semibold transition-colors duration-200 hover:text-primary"
                >
                  <span>{pick(q.question, locale)}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {pick(q.answer, locale)}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Quote, Star } from 'lucide-react'
import { api } from '@/lib/api'
import { pick } from '@/lib/i18n-pick'
import { SectionHeading } from '@/components/site/section-heading'
import { Skeleton } from '@/components/ui/skeleton'
import type { Locale, Testimonial } from '@tiqni/types'

export function Testimonials() {
  const tr = useTranslations('testimonials')
  const locale = useLocale() as Locale
  const [items, setItems] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Testimonial[]>('/testimonials')
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="container">
          <SectionHeading eyebrow={tr('eyebrow')} title={tr('title')} subtitle={tr('subtitle')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col rounded-2xl border bg-card p-6 shadow-card">
                <Skeleton className="h-4 w-24" />
                <div className="mt-4 space-y-2.5">
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-2/3" />
                </div>
                <div className="mt-6 border-t pt-4">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="mt-2 h-3 w-20" />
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
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={tr('eyebrow')} title={tr('title')} subtitle={tr('subtitle')} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <motion.div
              key={t._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="relative flex flex-col rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <Quote className="absolute end-6 top-6 h-8 w-8 text-primary/10" aria-hidden />
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 leading-relaxed text-foreground/80">{pick(t.content, locale)}</p>
              <div className="mt-6 border-t pt-4">
                <div className="font-semibold">{pick(t.clientName, locale)}</div>
                {pick(t.clientTitle, locale) ? (
                  <div className="text-sm text-muted-foreground">{pick(t.clientTitle, locale)}</div>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { api } from '@/lib/api'
import { pick } from '@/lib/i18n-pick'
import { SectionHeading } from '@/components/site/section-heading'
import { Skeleton } from '@/components/ui/skeleton'
import type { Locale, TeamMember } from '@tiqni/types'

export function TeamSection() {
  const t = useTranslations('team')
  const locale = useLocale() as Locale
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<TeamMember[]>('/team')
      .then((r) => setMembers(r.data))
      .catch(() => setMembers([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="py-24 md:py-32">
        <div className="container">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center rounded-3xl border bg-card p-8 text-center shadow-card"
              >
                <Skeleton className="h-28 w-28 rounded-full" />
                <Skeleton className="mt-5 h-5 w-28" />
                <Skeleton className="mt-2 h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (members.length === 0) return null

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => {
            const name = pick(m.name, locale)
            return (
              <motion.article
                key={m._id}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col items-center overflow-hidden rounded-3xl border bg-card p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-lifted"
              >
                {/* ambient hover glow */}
                <div
                  className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />

                <div className="relative">
                  <div className="relative h-28 w-28 rounded-full bg-gradient-to-bl from-primary/30 via-primary/10 to-accent p-[3px] transition-transform duration-500 group-hover:scale-[1.04]">
                    <div className="relative h-full w-full overflow-hidden rounded-full ring-4 ring-card">
                      {m.avatar ? (
                        <Image
                          src={m.avatar}
                          alt={name}
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-bl from-primary/15 to-accent text-3xl font-bold text-primary/60">
                          {name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <h3 className="relative mt-5 text-lg font-semibold leading-tight">{name}</h3>
                <p className="relative mt-1 text-sm font-medium text-primary">{pick(m.role, locale)}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

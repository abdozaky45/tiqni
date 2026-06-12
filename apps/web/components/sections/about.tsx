'use client'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import type { SiteSettings } from '@tiqni/types'

interface Props {
  settings: SiteSettings
}

export function About({ settings }: Props) {
  const t = useTranslations('about')
  // Same admin-managed source as the Stats band, so the numbers always match.
  const stats = [
    { value: settings.statsClients, label: t('statHappyClients') },
    { value: settings.statsProjects, label: t('statProjects') },
    { value: settings.statsYears, label: t('statYears') },
  ]

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60 rtl:bg-gradient-to-l"
              aria-hidden
            />
            <span className="text-sm font-semibold text-primary">{t('eyebrow')}</span>
          </div>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.75rem]">{t('title')}</h2>
          <p className="mt-5 leading-loose text-muted-foreground">{t('p1')}</p>
          <p className="mt-4 leading-loose text-muted-foreground">{t('p2')}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border bg-card p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <div dir="ltr" className="font-display text-3xl font-bold tabular-nums text-primary sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

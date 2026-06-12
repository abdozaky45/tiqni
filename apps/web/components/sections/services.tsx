'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Smartphone, Globe, Lightbulb, Megaphone, ArrowLeft, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/site/section-heading'

export function Services() {
  const t = useTranslations('services')
  const tsp = useTranslations('servicePages')
  const locale = useLocale()

  /* Bento layout: the two flagship offers (web + marketing) get the wide
     cells; consulting and mobile fill the narrow ones. */
  const items = [
    { key: 'web', icon: Globe, title: t('web.title'), desc: t('web.desc'), wide: true },
    { key: 'mobile', icon: Smartphone, title: t('mobile.title'), desc: t('mobile.desc'), wide: false },
    { key: 'consulting', icon: Lightbulb, title: t('consulting.title'), desc: t('consulting.desc'), wide: false },
    { key: 'marketing', icon: Megaphone, title: t('marketing.title'), desc: t('marketing.desc'), wide: true },
  ] as const

  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(s.wide && 'lg:col-span-2')}
            >
              <Link
                href={`/${locale}/services/${s.key}`}
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6 shadow-card transition-all duration-300',
                  'hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated focus-ring',
                  s.wide && 'md:p-8',
                )}
              >
                {/* Hover glow wash from the brand gradient */}
                <div
                  className="absolute inset-0 bg-gradient-to-bl from-primary/[0.07] via-transparent to-[hsl(var(--brand-accent)/0.05)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <div className={cn('relative flex flex-1 gap-8', s.wide && 'lg:items-center')}>
                  <div className="flex flex-1 flex-col">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-bl from-primary to-[hsl(var(--brand-accent))] text-primary-foreground shadow-primary-glow ring-1 ring-inset ring-white/25 transition-transform duration-300 group-hover:scale-105">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold transition-colors group-hover:text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                      {tsp('learnMore')}
                      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 ltr:rotate-180 ltr:group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  {/* Wide cells fill their extra width with feature highlights */}
                  {s.wide && (
                    <ul className="hidden w-2/5 shrink-0 flex-col justify-center gap-2.5 lg:flex">
                      {([1, 2, 3] as const).map((n) => (
                        <li
                          key={n}
                          className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-secondary/50 px-3.5 py-2.5 text-xs font-medium text-foreground/80"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                          {tsp(`${s.key}.features.t${n}`)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

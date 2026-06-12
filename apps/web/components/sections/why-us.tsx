'use client'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Rocket, Code2, Headphones, Wallet } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

export function WhyUs() {
  const t = useTranslations('whyUs')
  const features = [
    { icon: Rocket, title: t('speed.title'), desc: t('speed.desc') },
    { icon: Code2, title: t('code.title'), desc: t('code.desc') },
    { icon: Headphones, title: t('support.title'), desc: t('support.desc') },
    { icon: Wallet, title: t('pricing.title'), desc: t('pricing.desc') },
  ]

  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        {/* Editorial numbered ledger — a deliberate break from the card
            grids above and below it. */}
        <div className="mx-auto mt-14 max-w-4xl border-y divide-y divide-border">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group grid items-start gap-x-8 gap-y-2 py-8 sm:grid-cols-[4rem_minmax(0,15rem)_1fr]"
            >
              <span
                dir="ltr"
                className="font-mono text-3xl font-bold leading-none text-muted-foreground/30 transition-colors duration-300 group-hover:text-primary sm:pt-1"
                aria-hidden
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="flex items-center gap-2.5 text-lg font-semibold">
                <f.icon className="h-5 w-5 shrink-0 text-primary" />
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:pt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

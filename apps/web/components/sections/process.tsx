'use client'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Search, PencilRuler, Code2, Rocket } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

export function Process() {
  const t = useTranslations('process')
  const steps = [
    { icon: Search, title: t('discovery.title'), desc: t('discovery.desc') },
    { icon: PencilRuler, title: t('design.title'), desc: t('design.desc') },
    { icon: Code2, title: t('develop.title'), desc: t('develop.desc') },
    { icon: Rocket, title: t('launch.title'), desc: t('launch.desc') },
  ]

  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />
        <div className="relative mt-16">
          {/* Connector rail running through the step markers (desktop) */}
          <div
            className="absolute top-7 hidden h-px w-full bg-gradient-to-l from-transparent via-primary/40 to-transparent lg:block"
            aria-hidden
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="group relative text-center"
              >
                {/* Opaque marker breaks the rail behind it */}
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-card shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-primary-glow">
                  <s.icon className="h-6 w-6 text-primary" />
                  <span className="absolute -end-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary font-mono text-[11px] font-bold text-primary-foreground shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import type { SiteSettings } from '@tiqni/types'

interface Props {
  settings: SiteSettings
}

/**
 * Counts a settings value like "+80" or "20+" up from zero on first view,
 * preserving whatever prefix/suffix surrounds the number.
 */
function CountUp({ value }: { value: string }) {
  const match = value.match(/\d+/)
  const hasNumber = match !== null
  const target = match ? parseInt(match[0], 10) : 0
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  // Deps must stay primitive: each onUpdate re-render would otherwise
  // recreate `match` (a fresh array), re-run the effect, and restart the
  // count from zero forever.
  useEffect(() => {
    if (!inView || !hasNumber) return
    if (reduceMotion) {
      setDisplay(target)
      return
    }
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, target, hasNumber])

  if (!match) return <span>{value}</span>
  const [prefix, suffix] = [value.slice(0, match.index), value.slice((match.index ?? 0) + match[0].length)]
  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export function Stats({ settings }: Props) {
  const t = useTranslations('stats')
  const items = [
    { value: settings.statsProjects, label: t('projects') },
    { value: settings.statsClients, label: t('clients') },
    { value: settings.statsYears, label: t('years') },
    { value: settings.statsTech, label: t('tech') },
  ]
  return (
    <section className="stats-band relative overflow-hidden py-16 text-white md:py-20">
      <div
        className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
        aria-hidden
      />
      <div className="container relative grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {items.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="text-center"
          >
            <div className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              <CountUp value={s.value} />
            </div>
            <div className="mt-2.5 text-sm font-medium text-white/75">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

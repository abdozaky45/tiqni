'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowLeft, Check, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeroCodeCard } from '@/components/sections/hero-code-card'

const ROTATE_INTERVAL_MS = 2600

/* Orchestrated entrance: each hero element arrives in reading order. */
const stage: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const heroItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

/** Cycles the highlighted headline word through the studio's offerings,
    sitting on a hand-drawn brand underline that sketches itself in. */
function RotatingHighlight({ words }: { words: string[] }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), ROTATE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [reduceMotion, words.length])

  return (
    <span className="relative inline-block">
      <span className="relative -mb-[0.18em] inline-grid overflow-hidden pb-[0.18em] align-bottom">
        {/* Invisible copies reserve the widest word so the layout never jumps */}
        {words.map((w) => (
          <span key={w} className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden>
            {w}
          </span>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient-brand col-start-1 row-start-1 whitespace-nowrap"
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      {/* Marker-style underline drawing itself under the word slot */}
      <svg
        className="absolute inset-x-0 -bottom-[0.05em] -z-10 h-[0.22em] w-full"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-underline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--brand-accent))" />
          </linearGradient>
        </defs>
        <motion.path
          d="M3 10 C 55 3, 145 3, 197 10"
          fill="none"
          stroke="url(#hero-underline)"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
        />
      </svg>
    </span>
  )
}

export function Hero() {
  const t = useTranslations('hero')
  const locale = useLocale()
  const base = `/${locale}`

  const rotatingWords = [t('rotate1'), t('rotate2'), t('rotate3'), t('rotate4')]

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      {/* Layered ambient background */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/60 via-background to-background"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.4] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] [background-image:radial-gradient(circle_at_1px_1px,hsl(var(--primary)/0.5)_1px,transparent_0)] [background-size:36px_36px]"
        aria-hidden
      />
      {/* Aurora blobs — indigo + fuchsia, slow ambient drift */}
      <div
        className="absolute -top-32 start-1/3 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl motion-safe:animate-aurora"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -start-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-[hsl(var(--brand-accent)/0.14)] blur-3xl motion-safe:animate-aurora-slow"
        aria-hidden
      />
      <div
        className="absolute -end-32 top-1/4 -z-10 h-[24rem] w-[24rem] rounded-full bg-primary/15 blur-3xl motion-safe:animate-aurora-slow"
        aria-hidden
      />
      <div className="container py-16 lg:py-20">
        <motion.div
          variants={stage}
          initial="hidden"
          animate="show"
          className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          {/* Copy column — start-aligned on desktop, centered on mobile */}
          <div className="text-center lg:text-start">
            <motion.span
              variants={heroItem}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-sm font-medium text-primary shadow-soft backdrop-blur"
            >
              <Sparkles className="h-4 w-4" />
              {t('badge')}
            </motion.span>
            <motion.h1
              variants={heroItem}
              className="mt-6 text-4xl font-bold leading-[1.12] sm:text-5xl xl:text-6xl"
            >
              {/* Deliberate two-line lockup: the rotating slot owns line two,
                  so rotation never reflows the sentence. */}
              <span className="block">{t('title1')}</span>
              <span className="mt-2 block">
                <RotatingHighlight words={rotatingWords} />
                {t('title2') && <> {t('title2')}</>}
              </span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0"
            >
              {t('subtitle')}
            </motion.p>
            <motion.div
              variants={heroItem}
              className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start"
            >
              <Button asChild size="lg">
                <Link href={`${base}#contact`}>
                  {t('ctaPrimary')}
                  <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`${base}#projects`}>{t('ctaSecondary')}</Link>
              </Button>
            </motion.div>
            <motion.p
              variants={heroItem}
              className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start"
            >
              <Check className="h-4 w-4 text-primary" />
              {t('trust')}
            </motion.p>
          </div>

          {/* Editor column — a working artifact, slightly tilted off-grid */}
          <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
            <div className="transition-transform duration-500 lg:-rotate-1 lg:hover:rotate-0">
              <HeroCodeCard />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

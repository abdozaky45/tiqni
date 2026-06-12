'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'

/* Mirrors the hero's stagger item so the card joins the entrance sequence. */
const heroItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

/* Syntax tints drawn from the brand palette — keywords in fuchsia,
   strings in success green, punctuation in muted ink. */
const kw = 'text-[hsl(var(--brand-accent))]'
const str = 'text-success'
const prop = 'text-foreground/80'
const punc = 'text-muted-foreground/70'
const fn = 'text-primary'

interface Token {
  text: string
  cls: string
}

const LINE_HEIGHT_REM = 1.75

function buildLines(comment: string, idea: string): Token[][] {
  return [
    [{ text: comment, cls: punc }],
    [
      { text: 'const ', cls: kw },
      { text: 'project', cls: prop },
      { text: ' = {', cls: punc },
    ],
    [
      { text: '  idea', cls: prop },
      { text: ': ', cls: punc },
      { text: `'${idea}'`, cls: str },
      { text: ',', cls: punc },
    ],
    [
      { text: '  stack', cls: prop },
      { text: ': [', cls: punc },
      { text: "'Next.js'", cls: str },
      { text: ', ', cls: punc },
      { text: "'Flutter'", cls: str },
      { text: ', ', cls: punc },
      { text: "'NestJS'", cls: str },
      { text: '],', cls: punc },
    ],
    [
      { text: '  marketing', cls: prop },
      { text: ': ', cls: punc },
      { text: 'true', cls: kw },
      { text: ',', cls: punc },
    ],
    [
      { text: '  quality', cls: prop },
      { text: ': ', cls: punc },
      { text: "'production-grade'", cls: str },
      { text: ',', cls: punc },
    ],
    [{ text: '}', cls: punc }],
    [],
    [
      { text: 'await ', cls: kw },
      { text: 'tiqni', cls: fn },
      { text: '.', cls: punc },
      { text: 'ship', cls: fn },
      { text: '(', cls: punc },
      { text: 'project', cls: prop },
      { text: ')', cls: punc },
    ],
  ]
}

/**
 * The hero's signature element: a mock editor window that "writes" the
 * visitor's project config character by character on first view. Code is
 * real-looking TypeScript (LTR by nature) with one Arabic string as the
 * bilingual wink.
 */
export function HeroCodeCard() {
  const t = useTranslations('hero')
  const lines = buildLines(t('codeComment'), t('codeIdea'))
  const totalChars = lines.reduce(
    (sum, line) => sum + line.reduce((s, tok) => s + tok.text.length, 0),
    0,
  )

  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const done = typed >= totalChars

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setTyped(totalChars)
      return
    }
    const id = setInterval(() => {
      setTyped((n) => {
        if (n + 2 >= totalChars) {
          clearInterval(id)
          return totalChars
        }
        return n + 2
      })
    }, 24)
    return () => clearInterval(id)
  }, [inView, reduceMotion, totalChars])

  // Walk the token stream, emitting only the first `typed` characters.
  let budget = typed
  const rendered = lines.map((line, li) => {
    const parts: ReactNode[] = []
    let lineHasCaret = false
    for (let ti = 0; ti < line.length; ti++) {
      const tok = line[ti]
      if (budget <= 0) break
      const take = Math.min(tok.text.length, budget)
      budget -= take
      parts.push(
        <span key={ti} className={tok.cls}>
          {tok.text.slice(0, take)}
        </span>,
      )
      if (budget === 0 && !done) lineHasCaret = true
    }
    return { key: li, parts, lineHasCaret }
  })

  return (
    <motion.div variants={heroItem} className="relative w-full">
      {/* Glow pedestal */}
      <div
        className="absolute -inset-x-8 -bottom-10 top-1/2 -z-10 rounded-[3rem] bg-gradient-to-t from-primary/20 via-[hsl(var(--brand-accent)/0.08)] to-transparent blur-2xl"
        aria-hidden
      />
      <div
        ref={ref}
        className="overflow-hidden rounded-2xl border border-border/80 bg-card/90 text-start shadow-lifted ring-1 ring-black/5 backdrop-blur dark:bg-card/80"
      >
        {/* Window chrome */}
        <div
          dir="ltr"
          className="flex items-center gap-2 border-b border-border/70 bg-secondary/60 px-4 py-3"
        >
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
          <span className="ms-3 rounded-md bg-background/70 px-2.5 py-1 font-mono text-xs text-muted-foreground">
            tiqni.config.ts
          </span>
        </div>
        {/* Code body — fixed height so typing never shifts the layout */}
        <pre
          dir="ltr"
          className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm"
          style={{ minHeight: `${lines.length * LINE_HEIGHT_REM + 2.5}rem` }}
          aria-hidden
        >
          <code>
            {rendered.map(({ key, parts, lineHasCaret }) => (
              <span key={key} className="block min-h-7">
                {parts}
                {lineHasCaret && <span className="text-foreground">▍</span>}
              </span>
            ))}
            {done && <span className="text-foreground motion-safe:animate-pulse"> ▍</span>}
          </code>
        </pre>
      </div>
    </motion.div>
  )
}

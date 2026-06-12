'use client'
import { useEffect, useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Languages } from 'lucide-react'
import { locales, type Locale } from '@/i18n/config'
import { usePathname, useRouter } from '@/i18n/navigation'

const RESTORE_KEY = 'tiqni:restore-scroll'

export function LanguageToggle() {
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')
  const [isPending, startTransition] = useTransition()

  const switchTo = locales.find((l) => l !== locale) as Locale

  // After the locale flips, return the reader to exactly where they were and
  // hold that position while the RTL/LTR re-render, font swap, and streamed
  // sections reflow the page. The toggle itself gets remounted mid-switch,
  // so the marker stays in sessionStorage (with an expiry) and whichever
  // instance is alive continues the pinning — only user input or the
  // deadline clears it.
  useEffect(() => {
    let marker: { y: number; t: number } | null = null
    try {
      const raw = sessionStorage.getItem(RESTORE_KEY)
      if (raw) marker = JSON.parse(raw) as { y: number; t: number }
    } catch {
      /* storage unavailable — nothing to restore */
    }
    if (!marker || Date.now() - marker.t > 5000) return

    const target = marker.y
    const deadline = marker.t + 2500
    const el = document.documentElement
    const apply = () => {
      const prev = el.style.scrollBehavior
      el.style.scrollBehavior = 'auto'
      window.scrollTo(0, target)
      el.style.scrollBehavior = prev
    }

    let raf = 0
    const detach = () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('wheel', abort)
      window.removeEventListener('touchstart', abort)
      window.removeEventListener('keydown', abort)
    }
    const finish = () => {
      detach()
      try {
        sessionStorage.removeItem(RESTORE_KEY)
      } catch {
        /* ignore */
      }
    }
    // Real user input hands control back immediately.
    const abort = finish
    const pin = () => {
      if (Math.abs(window.scrollY - target) > 2) apply()
      if (Date.now() < deadline) raf = requestAnimationFrame(pin)
      else finish()
    }
    window.addEventListener('wheel', abort, { passive: true })
    window.addEventListener('touchstart', abort, { passive: true })
    window.addEventListener('keydown', abort)
    apply()
    raf = requestAnimationFrame(pin)
    // On unmount mid-switch, stop our loop but leave the marker for the
    // successor instance to pick up.
    return detach
  }, [locale])

  const onSwitch = () => {
    // Drop any stale #anchor (it would yank the page to that section on
    // every switch) and leave a restore marker for the effect above.
    try {
      sessionStorage.setItem(
        RESTORE_KEY,
        JSON.stringify({ y: Math.round(window.scrollY), t: Date.now() }),
      )
    } catch {
      /* best-effort */
    }
    startTransition(() => {
      router.replace(pathname, { locale: switchTo, scroll: false })
    })
  }

  return (
    <button
      onClick={onSwitch}
      disabled={isPending}
      aria-label={t('switchLanguage')}
      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-ring disabled:opacity-60"
    >
      <Languages className="h-4 w-4" />
      {t('switchLang')}
    </button>
  )
}

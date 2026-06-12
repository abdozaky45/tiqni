'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { LanguageToggle } from '@/components/language-toggle'
import { cn } from '@/lib/utils'

export function Navbar() {
  const t = useTranslations('nav')
  const tCommon = useTranslations('common')
  const locale = useLocale()
  const base = `/${locale}`
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: `${base}#about`, label: t('about') },
    { href: `${base}#services`, label: t('services') },
    { href: `${base}#projects`, label: t('projects') },
    { href: `${base}/blog`, label: t('blog') },
    { href: `${base}#contact`, label: t('contact') },
  ]

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-all duration-300',
        scrolled
          ? 'border-border bg-background/80 shadow-soft backdrop-blur-xl'
          : 'border-transparent bg-background/60 backdrop-blur',
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        <Logo brand={tCommon('brand')} href={base} />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-ring"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <LanguageToggle />
            <ThemeToggle label={tCommon('toggleTheme')} />
          </div>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href={`${base}#contact`}>{t('cta')}</Link>
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? tCommon('closeMenu') : tCommon('openMenu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors duration-200 hover:bg-secondary focus-ring md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'grid overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] border-transparent opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <nav className="container flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-ring"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle label={tCommon('toggleTheme')} />
            </div>
            <Button asChild className="mt-3 w-full" onClick={() => setOpen(false)}>
              <Link href={`${base}#contact`}>{t('cta')}</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}

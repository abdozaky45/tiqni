'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Moon, Sun } from 'lucide-react'

const STORAGE_KEY = 'tiqni_theme'

type Theme = 'light' | 'dark'

function getStoredTheme(): Theme {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
}

/**
 * Theme switcher. Used in both the public navbar (under NextIntlClientProvider)
 * and the admin layout (which is NOT wired to next-intl), so the accessible
 * label is passed in as a prop rather than read from i18n context.
 */
export function ThemeToggle({ label = 'تبديل الوضع' }: { label?: string }) {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setTheme(getStoredTheme())
    setMounted(true)
  }, [])

  // Re-assert the theme on every navigation. The toggle lives in a persistent
  // layout (navbar), so without this a locale switch — which re-renders <html>
  // with a new lang/dir — could leave the theme class out of sync.
  useEffect(() => {
    applyTheme(getStoredTheme())
  }, [pathname])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    applyTheme(next)
  }

  return (
    <button
      onClick={toggle}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-ring"
    >
      {mounted && theme === 'dark' ? (
        <Sun className="h-4 w-4 text-primary" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  )
}

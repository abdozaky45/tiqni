'use client'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const t = useTranslations('common')
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('backToTop')}
      className="fixed bottom-6 end-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:shadow-primary-glow focus-ring active:scale-100"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}

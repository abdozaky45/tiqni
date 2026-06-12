'use client'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'tiqni_cookies_accepted'

export function CookieBanner() {
  const t = useTranslations('cookies')
  const tc = useTranslations('common')
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setShow(true)
    }
  }, [])

  const accept = () => {
    window.localStorage.setItem(STORAGE_KEY, '1')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-4 shadow-lg backdrop-blur">
      <div className="container flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{t('text')}</p>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" onClick={accept}>
            {t('accept')}
          </Button>
          <button
            onClick={accept}
            aria-label={tc('close')}
            className="rounded-md p-1 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-ring"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Graceful error boundary for the public site. Keeps the navbar/footer
 * (rendered by the parent layout) and replaces only the page content with a
 * friendly, bilingual recovery UI plus a retry action.
 */
export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('error')
  const locale = useLocale()

  useEffect(() => {
    // Surface the error for debugging / monitoring tools.
    console.error(error)
  }, [error])

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{t('title')}</h1>
      <p className="mt-3 max-w-md text-pretty text-muted-foreground">{t('description')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>{t('retry')}</Button>
        <Button asChild variant="outline">
          <Link href={`/${locale}`}>{t('home')}</Link>
        </Button>
      </div>
    </div>
  )
}

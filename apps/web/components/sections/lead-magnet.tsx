'use client'
import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Download, FileText } from 'lucide-react'
import { api } from '@/lib/api'
import { pick } from '@/lib/i18n-pick'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { Locale, SiteSettings } from '@tiqni/types'

interface Props {
  settings: SiteSettings
}

export function LeadMagnet({ settings }: Props) {
  const t = useTranslations('leadMagnet')
  const locale = useLocale() as Locale
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  if (!settings.leadMagnetUrl) return null

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      await api.post('/newsletter/subscribe', { email, source: 'lead_magnet' })
      setStatus('success')
      window.open(settings.leadMagnetUrl, '_blank', 'noopener,noreferrer')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-gradient-to-bl from-accent via-background to-background py-20">
      <div className="container">
        <div className="mx-auto grid max-w-4xl items-center gap-8 rounded-3xl border bg-card p-8 shadow-card md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/15">
              <FileText className="h-3.5 w-3.5" />
              {t('badge')}
            </div>
            <h2 className="mt-4 text-2xl font-bold md:text-3xl">{pick(settings.leadMagnetTitle, locale)}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t('desc')}</p>
            <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                required
                placeholder={t('emailPlaceholder')}
                aria-label={t('emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={status === 'submitting'}>
                <Download className="h-4 w-4" />
                {status === 'submitting' ? '...' : t('download')}
              </Button>
            </form>
            {status === 'success' && (
              <p className="mt-3 text-sm font-medium text-success">{t('success')}</p>
            )}
            {status === 'error' && (
              <p className="mt-3 text-sm text-destructive">{t('error')}</p>
            )}
          </div>
          <div className="hidden md:block">
            <div className="flex h-44 w-36 items-center justify-center rounded-2xl bg-gradient-to-bl from-primary/15 to-primary/5 text-primary ring-1 ring-inset ring-primary/15">
              <FileText className="h-16 w-16" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Mail } from 'lucide-react'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'

export function NewsletterSection() {
  const t = useTranslations('newsletter')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      await api.post('/newsletter/subscribe', { email, source: 'newsletter' })
      setEmail('')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="py-16">
      <div className="container">
        {/* Bold brand band — the page's second color anchor after Stats */}
        <div className="stats-band relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-8 text-center text-white shadow-lifted md:p-12">
          <div
            className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -top-20 start-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-white/15 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-inset ring-white/30 backdrop-blur">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold md:text-3xl">{t('title')}</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/80">
              {t('subtitle')}
            </p>
            {/* Joined glass pill: input + button as one control */}
            <form
              onSubmit={submit}
              className="mx-auto mt-7 flex max-w-md items-center gap-1.5 rounded-2xl bg-white/10 p-1.5 ring-1 ring-inset ring-white/25 backdrop-blur transition-shadow focus-within:ring-2 focus-within:ring-white/60"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                aria-label={t('emailPlaceholder')}
                className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-white placeholder:text-white/60 focus:outline-none"
              />
              <Button
                type="submit"
                disabled={status === 'submitting'}
                className="shrink-0 bg-white text-primary [background-image:none] hover:bg-white/90 hover:shadow-elevated"
              >
                {status === 'submitting' ? '...' : t('subscribe')}
              </Button>
            </form>
            {status === 'success' && (
              <p className="mt-4 text-sm font-medium text-white">✓ {t('success')}</p>
            )}
            {status === 'error' && <p className="mt-4 text-sm text-white/90">{t('error')}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

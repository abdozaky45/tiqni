'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import { Mail, Phone, MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { api } from '@/lib/api'
import { getAttribution } from '@/lib/attribution'
import { pick } from '@/lib/i18n-pick'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { Locale, ServiceType, SiteSettings } from '@tiqni/types'

interface Props {
  settings: SiteSettings
  /** Preselects the service on landing pages so the lead arrives pre-qualified. */
  defaultService?: ServiceType
}

export function Contact({ settings, defaultService = 'web' }: Props) {
  const t = useTranslations('contact')
  const locale = useLocale() as Locale

  const schema = z.object({
    name: z.string().min(2, t('errorName')),
    email: z.string().email(t('errorEmail')),
    phone: z.string().optional(),
    serviceType: z.enum(['web', 'mobile', 'consulting', 'marketing', 'other']),
    message: z.string().min(5, t('errorMessage')),
  })
  type FormValues = z.infer<typeof schema>

  const EMPTY: FormValues = {
    name: '',
    email: '',
    phone: '',
    serviceType: defaultService,
    message: '',
  }

  const SERVICES: { value: FormValues['serviceType']; label: string }[] = [
    { value: 'web', label: t('serviceWeb') },
    { value: 'mobile', label: t('serviceMobile') },
    { value: 'consulting', label: t('serviceConsulting') },
    { value: 'marketing', label: t('serviceMarketing') },
    { value: 'other', label: t('serviceOther') },
  ]

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
  })

  const onSubmit = async (data: FormValues) => {
    setStatus('submitting')
    try {
      await api.post('/contacts', { ...data, ...getAttribution() })
      reset(EMPTY)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      {/* Closing-section ambience so the form reads as a destination */}
      <div className="brand-glow absolute inset-x-0 bottom-0 -z-10 h-2/3 rotate-180" aria-hidden />
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60 rtl:bg-gradient-to-l"
              aria-hidden
            />
            <span className="text-sm font-semibold text-primary">{t('eyebrow')}</span>
          </div>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.75rem]">
            {t('title')}
          </h2>
          <p className="mt-5 leading-loose text-muted-foreground">
            {pick(settings.contactIntro, locale)}
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="group flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-secondary/60 focus-ring"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="transition-colors group-hover:text-primary">
                  {settings.contactEmail}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                className="group flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-secondary/60 focus-ring"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </span>
                <span dir="ltr" className="transition-colors group-hover:text-primary">
                  {settings.contactPhone}
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3 p-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/15">
                <MapPin className="h-5 w-5" />
              </span>
              <span>{pick(settings.contactAddress, locale)}</span>
            </li>
          </ul>

          {settings.calendlyUrl && (
            <a
              href={settings.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-primary-glow focus-ring"
            >
              {t('bookCall')}
            </a>
          )}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative overflow-hidden rounded-3xl border bg-card p-6 shadow-lifted md:p-8"
        >
          {/* Brand hairline crowning the form card */}
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-primary via-[hsl(var(--brand-accent))] to-primary"
            aria-hidden
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t('name')}</Label>
              <Input id="name" className="h-11 rounded-xl" {...register('name')} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" type="email" className="h-11 rounded-xl" {...register('email')} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="phone">{t('phone')}</Label>
              <Input id="phone" className="h-11 rounded-xl" {...register('phone')} />
            </div>
          </div>

          {/* Service picker — tappable pills beat a buried native select */}
          <div className="mt-5 space-y-2.5">
            <Label>{t('service')}</Label>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('service')}>
              {SERVICES.map((s) => (
                <label key={s.value} className="cursor-pointer">
                  <input
                    type="radio"
                    value={s.value}
                    {...register('serviceType')}
                    className="peer sr-only"
                  />
                  <span className="inline-flex rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:text-foreground peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:shadow-primary-glow peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
                    {s.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <Label htmlFor="message">{t('message')}</Label>
            <Textarea id="message" rows={5} className="rounded-xl" {...register('message')} />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="mt-7 w-full"
            disabled={status === 'submitting'}
            size="lg"
          >
            {status === 'submitting' ? t('submitting') : t('submit')}
            <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
          </Button>

          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex items-center justify-center gap-2.5 rounded-xl bg-success/10 px-4 py-3 text-sm font-medium text-success ring-1 ring-inset ring-success/25"
              role="status"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              {t('success')}
            </motion.div>
          )}
          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 text-center text-sm text-destructive ring-1 ring-inset ring-destructive/25"
              role="alert"
            >
              {t('error')}
            </motion.p>
          )}
        </form>
      </div>
    </section>
  )
}

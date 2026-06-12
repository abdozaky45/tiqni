import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import {
  Globe,
  Smartphone,
  Megaphone,
  Lightbulb,
  ArrowLeft,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BrowserFrame, frameUrl } from '@/components/site/browser-frame'
import { Contact } from '@/components/sections/contact'
import { getSettings } from '@/lib/settings'
import { pick } from '@/lib/i18n-pick'
import type { Locale, Project, ProjectCategory, ServiceType } from '@tiqni/types'

export const dynamic = 'force-dynamic'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

type ServiceKey = Exclude<ServiceType, 'other'>

const SERVICES: Record<
  ServiceKey,
  { icon: LucideIcon; categories: ProjectCategory[] }
> = {
  web: { icon: Globe, categories: ['web', 'ecommerce'] },
  mobile: { icon: Smartphone, categories: ['mobile'] },
  marketing: { icon: Megaphone, categories: [] },
  consulting: { icon: Lightbulb, categories: [] },
}

const SERVICE_KEYS = Object.keys(SERVICES) as ServiceKey[]

function isServiceKey(value: string): value is ServiceKey {
  return value in SERVICES
}

async function getProjects(categories: ProjectCategory[]): Promise<Project[]> {
  if (categories.length === 0) return []
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/projects`, { next: { revalidate: 60 } })
    if (!res.ok) return []
    const all = (await res.json()) as Project[]
    return all.filter((p) => categories.includes(p.category)).slice(0, 3)
  } catch {
    return []
  }
}

interface Props {
  params: { locale: string; service: string }
}

export function generateStaticParams() {
  return SERVICE_KEYS.map((service) => ({ service }))
}

export async function generateMetadata({ params }: Props) {
  if (!isServiceKey(params.service)) return { title: 'Service' }
  const t = await getTranslations({ locale: params.locale, namespace: 'servicePages' })
  const title = t(`${params.service}.title`)
  const description = t(`${params.service}.sub`)
  const url = `${SITE_URL}/${params.locale}/services/${params.service}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ar: `${SITE_URL}/ar/services/${params.service}`,
        en: `${SITE_URL}/en/services/${params.service}`,
      },
    },
    openGraph: { title, description, type: 'website', url },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function ServiceLandingPage({ params }: Props) {
  if (!isServiceKey(params.service)) notFound()
  const service = params.service
  const locale = params.locale as Locale
  const { icon: Icon, categories } = SERVICES[service]

  const [settings, projects, t, tc, tp] = await Promise.all([
    getSettings(),
    getProjects(categories),
    getTranslations({ locale, namespace: 'servicePages' }),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'projects' }),
  ])

  const title = t(`${service}.title`)
  const sub = t(`${service}.sub`)
  const features = Array.from({ length: 6 }, (_, i) => ({
    title: t(`${service}.features.t${i + 1}`),
    desc: t(`${service}.features.d${i + 1}`),
  }))
  const otherServices = SERVICE_KEYS.filter((key) => key !== service)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: sub,
    serviceType: title,
    provider: {
      '@type': 'Organization',
      name: tc('brand'),
      url: `${SITE_URL}/${locale}`,
    },
    areaServed: { '@type': 'Place', name: 'MENA' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero band */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/60 via-background to-background"
          aria-hidden
        />
        <div className="brand-glow absolute inset-x-0 top-0 -z-10 h-full" aria-hidden />
        <div
          className="absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] [background-image:radial-gradient(circle_at_1px_1px,hsl(var(--primary)/0.5)_1px,transparent_0)] [background-size:36px_36px]"
          aria-hidden
        />
        <div className="container py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-bl from-primary to-[hsl(var(--brand-accent))] text-primary-foreground shadow-primary-glow ring-1 ring-inset ring-white/25">
              <Icon className="h-8 w-8" />
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.15] sm:text-5xl">
              {title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {sub}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <a href="#contact">
                  {t('cta')}
                  <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`/${locale}#projects`}>{t('ctaSecondary')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold sm:text-4xl">{t('whatYouGet')}</h2>
            <p className="mt-4 text-muted-foreground">{t('whatYouGetSub')}</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elevated"
              >
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related work */}
      {projects.length > 0 && (
        <section className="bg-secondary/40 py-20 md:py-24">
          <div className="container">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">{t('relatedWork')}</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <article
                  key={p._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                >
                  <BrowserFrame url={frameUrl(p.liveUrl)}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <Image
                        src={p.image}
                        alt={pick(p.title, locale)}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </BrowserFrame>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-semibold">{pick(p.title, locale)}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {pick(p.description, locale)}
                    </p>
                    {p.slug && (
                      <div className="mt-auto pt-5">
                        <Button asChild size="sm" variant="outline" className="w-full">
                          <Link href={`/${locale}/projects/${p.slug}`}>{tp('details')}</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="stats-band relative overflow-hidden py-16 text-white">
        <div
          className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]"
          aria-hidden
        />
        <div className="container relative text-center">
          <p className="mx-auto max-w-2xl text-balance text-2xl font-bold leading-snug sm:text-3xl">
            {t('ctaBand')}
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <a href="#contact">{t('cta')}</a>
          </Button>
        </div>
      </section>

      {/* Contact form, preselected to this service */}
      <Contact settings={settings} defaultService={service} />

      {/* Cross-links to the other services */}
      <section className="border-t py-16">
        <div className="container">
          <h2 className="text-center text-xl font-bold">{t('otherServices')}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {otherServices.map((key) => {
              const OtherIcon = SERVICES[key].icon
              return (
                <Link
                  key={key}
                  href={`/${locale}/services/${key}`}
                  className="focus-ring group flex items-center gap-3 rounded-xl border bg-card p-4 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-inset ring-primary/15">
                    <OtherIcon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold transition-colors group-hover:text-primary">
                    {t(`${key}.title`)}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

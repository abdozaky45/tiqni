import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { ClientLogosStrip } from '@/components/sections/client-logos'
import { WhyUs } from '@/components/sections/why-us'
import { Services } from '@/components/sections/services'
import { Process } from '@/components/sections/process'
import { Projects } from '@/components/sections/projects'
import { TeamSection } from '@/components/sections/team'
import { Testimonials } from '@/components/sections/testimonials'
import { FaqSection } from '@/components/sections/faq'
import { Stats } from '@/components/sections/stats'
import { LeadMagnet } from '@/components/sections/lead-magnet'
import { NewsletterSection } from '@/components/sections/newsletter'
import { Contact } from '@/components/sections/contact'
import { getTranslations } from 'next-intl/server'
import { getSettings } from '@/lib/settings'
import { pick } from '@/lib/i18n-pick'
import type { Faq, Locale } from '@tiqni/types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

async function getFaqs(): Promise<Faq[]> {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/faqs`, { next: { revalidate: 300 } })
    if (!res.ok) return []
    return (await res.json()) as Faq[]
  } catch {
    return []
  }
}

interface Props {
  params: { locale: string }
}

export default async function HomePage({ params: { locale } }: Props) {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs()])
  const ts = await getTranslations({ locale, namespace: 'services' })
  const tc = await getTranslations({ locale, namespace: 'common' })
  const brandName = tc('brand')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brandName,
    url: `${SITE_URL}/${locale}`,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    address: { '@type': 'PostalAddress', addressLocality: pick(settings.contactAddress, locale as Locale) },
    sameAs: [settings.linkedinUrl, settings.twitterUrl, settings.instagramUrl].filter(Boolean),
  }

  const serviceKeys = ['mobile', 'web', 'consulting', 'marketing'] as const
  const servicesLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: ts('title'),
    itemListElement: serviceKeys.map((key, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: ts(`${key}.title`),
        description: ts(`${key}.desc`),
        serviceType: ts(`${key}.title`),
        provider: { '@type': 'Organization', name: brandName, url: `${SITE_URL}/${locale}` },
        areaServed: { '@type': 'Place', name: 'MENA' },
      },
    })),
  }

  const faqLd =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((q) => ({
            '@type': 'Question',
            name: pick(q.question, locale as Locale),
            acceptedAnswer: {
              '@type': 'Answer',
              text: pick(q.answer, locale as Locale),
            },
          })),
        }
      : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      <Hero />
      <ClientLogosStrip />
      <About settings={settings} />
      <WhyUs />
      <Services />
      <Process />
      <Projects />
      <TeamSection />
      <Testimonials />
      <Stats settings={settings} />
      <FaqSection />
      <LeadMagnet settings={settings} />
      <NewsletterSection />
      <Contact settings={settings} />
    </>
  )
}

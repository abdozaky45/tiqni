import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'terms' })
  const url = `${SITE_URL}/${locale}/terms`
  return {
    title: t('title'),
    description: t('metaDescription'),
    alternates: {
      canonical: url,
      languages: { ar: `${SITE_URL}/ar/terms`, en: `${SITE_URL}/en/terms` },
    },
    openGraph: { type: 'website', url, title: t('title'), description: t('metaDescription') },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('metaDescription') },
  }
}

export default async function TermsPage() {
  const t = await getTranslations('terms')
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-3xl font-bold">{t('title')}</h1>
      <p className="mt-4 text-muted-foreground leading-loose">{t('intro')}</p>
      <h2 className="mt-8 text-xl font-semibold">{t('section1Title')}</h2>
      <p className="mt-3 text-muted-foreground leading-loose">{t('section1')}</p>
      <h2 className="mt-8 text-xl font-semibold">{t('section2Title')}</h2>
      <p className="mt-3 text-muted-foreground leading-loose">{t('section2')}</p>
      <h2 className="mt-8 text-xl font-semibold">{t('section3Title')}</h2>
      <p className="mt-3 text-muted-foreground leading-loose">{t('section3')}</p>
    </div>
  )
}

import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const url = `${SITE_URL}/${locale}/privacy`
  return {
    title: t('title'),
    description: t('metaDescription'),
    alternates: {
      canonical: url,
      languages: { ar: `${SITE_URL}/ar/privacy`, en: `${SITE_URL}/en/privacy` },
    },
    openGraph: { type: 'website', url, title: t('title'), description: t('metaDescription') },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('metaDescription') },
  }
}

export default async function PrivacyPage() {
  const t = await getTranslations('privacy')
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-3xl font-bold">{t('title')}</h1>
      <p className="mt-4 text-muted-foreground leading-loose">{t('intro')}</p>
      <h2 className="mt-8 text-xl font-semibold">{t('section1Title')}</h2>
      <p className="mt-3 text-muted-foreground leading-loose">{t('section1')}</p>
      <h2 className="mt-8 text-xl font-semibold">{t('section2Title')}</h2>
      <p className="mt-3 text-muted-foreground leading-loose">{t('section2')}</p>
      <p className="mt-8 text-sm text-muted-foreground">{t('footer')}</p>
    </div>
  )
}

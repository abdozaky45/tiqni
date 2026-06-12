import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Alexandria, Cairo, Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { locales, localeDirection, type Locale } from '@/i18n/config'
import '../../globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

// Geometric Arabic display face — headings only; Cairo stays for body copy.
const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'metadata' })
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('title'), template: `%s | ${t('title')}` },
    description: t('description'),
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      siteName: 'Tiqni',
      url: `${SITE_URL}/${locale}`,
      title: t('title'),
      description: t('description'),
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: { ar: `${SITE_URL}/ar`, en: `${SITE_URL}/en` },
    },
    manifest: '/manifest.webmanifest',
  }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const themeScript = `
try {
  var d = localStorage.getItem('tiqni_theme') === 'dark';
  if (d) document.documentElement.classList.add('dark');
  document.documentElement.style.colorScheme = d ? 'dark' : 'light';
} catch(e) {}
`

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!locales.includes(locale as Locale)) notFound()
  const dir = localeDirection[locale as Locale]
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${cairo.variable} ${alexandria.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <NextIntlClientProvider messages={messages} locale={locale}>
          {children}
        </NextIntlClientProvider>
        {/* Privacy-friendly, cookieless analytics — public site only, so admin
            routes (separate root layout) are never tracked. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

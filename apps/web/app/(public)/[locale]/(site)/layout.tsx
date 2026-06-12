export const dynamic = 'force-dynamic'

import { getTranslations } from 'next-intl/server'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { BackToTop } from '@/components/site/back-to-top'
import { CookieBanner } from '@/components/site/cookie-banner'
import { AttributionTracker } from '@/components/site/attribution-tracker'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { getSettings } from '@/lib/settings'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const t = await getTranslations('common')
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lifted"
      >
        {t('skipToContent')}
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsappNumber} />
      <BackToTop />
      <CookieBanner />
      <AttributionTracker />
    </>
  )
}

import Link from 'next/link'
import { Linkedin, Twitter, Instagram, Mail } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'
import { Logo } from '@/components/site/logo'
import { pick } from '@/lib/i18n-pick'
import type { Locale, SiteSettings } from '@tiqni/types'

interface Props {
  settings: SiteSettings
}

export async function Footer({ settings }: Props) {
  const t = await getTranslations('footer')
  const nav = await getTranslations('nav')
  const tc = await getTranslations('common')
  const tsp = await getTranslations('servicePages')
  const locale = (await getLocale()) as Locale
  const base = `/${locale}`

  const socials = [
    settings.linkedinUrl && { href: settings.linkedinUrl, label: 'LinkedIn', Icon: Linkedin },
    settings.twitterUrl && { href: settings.twitterUrl, label: 'Twitter', Icon: Twitter },
    settings.instagramUrl && { href: settings.instagramUrl, label: 'Instagram', Icon: Instagram },
    { href: `mailto:${settings.contactEmail}`, label: 'Email', Icon: Mail },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Mail }[]

  return (
    <footer className="border-t bg-card pt-14 pb-6 text-sm">
      <div className="container">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-5">
          <div>
            <Logo brand={tc('brand')} href={base} />
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">{pick(settings.footerTagline, locale)}</p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:text-primary focus-ring"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="caps-en text-xs font-semibold text-foreground/70">{t('sectionSite')}</h4>
            <ul className="mt-4 space-y-2.5 text-muted-foreground">
              <li><Link href={`${base}#about`} className="transition-colors hover:text-primary">{nav('about')}</Link></li>
              <li><Link href={`${base}#services`} className="transition-colors hover:text-primary">{nav('services')}</Link></li>
              <li><Link href={`${base}#projects`} className="transition-colors hover:text-primary">{nav('projects')}</Link></li>
              <li><Link href={`${base}/blog`} className="transition-colors hover:text-primary">{nav('blog')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="caps-en text-xs font-semibold text-foreground/70">{nav('services')}</h4>
            <ul className="mt-4 space-y-2.5 text-muted-foreground">
              {(['web', 'mobile', 'marketing', 'consulting'] as const).map((key) => (
                <li key={key}>
                  <Link
                    href={`${base}/services/${key}`}
                    className="transition-colors hover:text-primary"
                  >
                    {tsp(`${key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="caps-en text-xs font-semibold text-foreground/70">{t('sectionContact')}</h4>
            <ul className="mt-4 space-y-2.5 text-muted-foreground">
              <li>
                <a href={`mailto:${settings.contactEmail}`} className="transition-colors hover:text-primary">
                  {settings.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-primary"
                >
                  <span dir="ltr" className="inline-block">
                    {settings.contactPhone}
                  </span>
                </a>
              </li>
              <li>{pick(settings.contactAddress, locale)}</li>
            </ul>
          </div>

          <div>
            <h4 className="caps-en text-xs font-semibold text-foreground/70">{t('sectionLegal')}</h4>
            <ul className="mt-4 space-y-2.5 text-muted-foreground">
              <li><Link href={`${base}/privacy`} className="transition-colors hover:text-primary">{t('privacy')}</Link></li>
              <li><Link href={`${base}/terms`} className="transition-colors hover:text-primary">{t('terms')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {tc('brand')} — {t('rights')}
        </div>
      </div>
    </footer>
  )
}

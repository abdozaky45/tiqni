import type { SiteSettings } from '@tiqni/types'

const DEFAULT_SETTINGS: SiteSettings = {
  statsProjects: '80+',
  statsClients: '50+',
  statsYears: '3+',
  statsTech: '20+',
  contactEmail: 'hello@tiqni.com',
  contactPhone: '+966 5X XXX XXXX',
  contactAddress: 'الرياض، المملكة العربية السعودية',
  contactIntro: 'ابعث لنا تفاصيل مشروعك، وراح يتواصل معك أحد فريقنا خلال 24 ساعة.',
  footerTagline: 'صُنع بشغف في المملكة العربية السعودية.',
  whatsappNumber: '',
  calendlyUrl: '',
  leadMagnetUrl: '',
  leadMagnetTitle: 'دليلك المجاني: بناء MVP في 14 يوم',
  linkedinUrl: '',
  twitterUrl: '',
  instagramUrl: '',
}

export async function getSettings(): Promise<SiteSettings> {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
  try {
    const res = await fetch(`${base}/settings`, { next: { revalidate: 30 } })
    if (!res.ok) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...(await res.json()) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

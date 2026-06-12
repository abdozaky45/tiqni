import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n/config'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
})

export const config = {
  // Skip admin, API, static files, internal Next.js paths
  matcher: ['/((?!admin|api|_next|_vercel|.*\\..*).*)'],
}

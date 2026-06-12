import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { Home } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function NotFoundPage() {
  const t = await getTranslations('notFound')
  const locale = await getLocale()

  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden py-24">
      <div className="brand-glow absolute inset-x-0 top-0 -z-10 h-full" aria-hidden />
      <div className="container text-center">
        <p className="text-gradient-brand text-8xl font-bold tabular-nums sm:text-9xl" dir="ltr">
          {t('code')}
        </p>
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{t('title')}</h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">
          {t('description')}
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href={`/${locale}`}>
            <Home className="h-4 w-4" />
            {t('home')}
          </Link>
        </Button>
      </div>
    </section>
  )
}

'use client'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { api } from '@/lib/api'
import { Skeleton } from '@/components/ui/skeleton'
import type { ClientLogo } from '@tiqni/types'

export function ClientLogosStrip() {
  const t = useTranslations('clientLogos')
  const [items, setItems] = useState<ClientLogo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<ClientLogo[]>('/client-logos')
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section className="border-y bg-card py-12">
        <div className="container">
          <p className="caps-en text-center text-sm font-medium text-muted-foreground">
            {t('title')}
          </p>
          <div className="mt-8 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 md:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-28" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (items.length === 0) return null

  const renderLogo = (c: ClientLogo, copy = 0) => {
    const inner = (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={c.logo}
        alt={copy === 0 ? c.name : ''}
        className="h-12 w-auto max-w-[140px] opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
      />
    )
    return c.websiteUrl ? (
      <a
        key={`${c._id}-${copy}`}
        href={c.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy === 0 ? c.name : undefined}
        tabIndex={copy === 0 ? undefined : -1}
        aria-hidden={copy === 0 ? undefined : true}
        className="shrink-0"
      >
        {inner}
      </a>
    ) : (
      <div key={`${c._id}-${copy}`} className="shrink-0" aria-hidden={copy !== 0}>
        {inner}
      </div>
    )
  }

  // With few logos a marquee loops awkwardly — fall back to the static grid.
  const useMarquee = items.length >= 5

  return (
    <section className="overflow-hidden border-y bg-card py-12">
      <div className="container">
        <p className="caps-en text-center text-sm font-medium text-muted-foreground">
          {t('title')}
        </p>
      </div>
      {useMarquee ? (
        <div
          dir="ltr"
          className="mt-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          {/* Track holds two copies; shifting by -50% loops seamlessly.
              Without motion-safe the track stays put, showing the first logos. */}
          <div className="flex w-max items-center gap-16 pe-16 hover:[animation-play-state:paused] motion-safe:animate-marquee">
            {items.map((c) => renderLogo(c, 0))}
            {items.map((c) => renderLogo(c, 1))}
          </div>
        </div>
      ) : (
        <div className="container mt-8 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 md:grid-cols-5">
          {items.map((c) => renderLogo(c, 0))}
        </div>
      )}
    </section>
  )
}

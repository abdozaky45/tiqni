import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Content-aware loading placeholder. Compose several of these to mirror the
 * real layout of whatever is loading (cards, list rows, media, text lines).
 */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn('animate-pulse rounded-md bg-muted', className)} {...props} />
}

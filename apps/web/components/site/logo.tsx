import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  /** Localized brand wordmark (e.g. "تقني" / "Tiqni"). */
  brand: string
  /** Destination (usually the locale home). */
  href: string
  className?: string
}

/**
 * The Tiqni brand mark: an indigo→fuchsia gradient monogram + wordmark.
 * The monogram reads as a terminal prompt — the brand initial followed by a
 * blinking cursor — tying the mark to the studio's craft.
 * Shared by the navbar and footer so the logo is identical everywhere.
 */
export function Logo({ brand, href, className }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn('group inline-flex items-center gap-2.5 rounded-lg focus-ring', className)}
    >
      <span
        className="flex h-9 w-9 items-end justify-center gap-[3px] rounded-xl bg-gradient-to-bl from-primary to-[hsl(var(--brand-accent))] pb-[7px] text-primary-foreground shadow-primary-glow ring-1 ring-inset ring-white/25 transition-transform duration-200 group-hover:scale-105"
        aria-hidden
      >
        <span className="font-display text-base font-bold leading-none">{brand.charAt(0)}</span>
        <span className="mb-[1px] h-[3px] w-2 rounded-full bg-white/90 motion-safe:group-hover:animate-pulse" />
      </span>
      <span className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-primary">
        {brand}
      </span>
    </Link>
  )
}

import { cn } from '@/lib/utils'

interface BrowserFrameProps {
  /** Address shown in the URL pill (hostname only reads best). */
  url?: string
  className?: string
  children: React.ReactNode
}

/**
 * Minimal browser chrome wrapped around project imagery so screenshots read
 * as living products instead of flat pictures.
 */
export function BrowserFrame({ url, className, children }: BrowserFrameProps) {
  return (
    <div className={cn('overflow-hidden', className)}>
      <div dir="ltr" className="flex items-center gap-1.5 border-b border-border/70 bg-secondary/70 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden />
        {url && (
          <span className="ms-2 max-w-[70%] truncate rounded bg-background/70 px-2 py-0.5 font-mono text-[10px] leading-4 text-muted-foreground">
            {url}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

/** Safe hostname for the URL pill; falls back to the brand domain. */
export function frameUrl(liveUrl?: string): string {
  if (liveUrl) {
    try {
      return new URL(liveUrl).hostname.replace(/^www\./, '')
    } catch {
      /* fall through */
    }
  }
  return 'tiqni.dev'
}

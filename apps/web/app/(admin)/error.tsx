'use client'
import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'

/**
 * Error boundary for the admin panel. The admin app is Arabic-only and is not
 * wired to next-intl, so the copy is intentionally hardcoded here.
 */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="mt-6 text-2xl font-bold">حدث خطأ ما</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        نعتذر، حدث خطأ غير متوقع في لوحة التحكم. حاول مرة أخرى.
      </p>
      <button
        onClick={reset}
        className="mt-8 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
      >
        حاول مرة أخرى
      </button>
    </div>
  )
}

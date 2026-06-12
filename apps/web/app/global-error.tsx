'use client'
import { useEffect } from 'react'

/**
 * Last-resort error boundary for failures in the root layout itself.
 * It replaces the whole document, so it ships its own <html>/<body> and
 * inline styles (the app stylesheet may not be available at this point).
 */
export default function GlobalError({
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
    <html lang="ar" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f7f8fc',
          color: '#181a24',
          fontFamily: 'system-ui, sans-serif',
          padding: '24px',
        }}
      >
        <div style={{ maxWidth: '420px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 12px' }}>حدث خطأ ما</h1>
          <p style={{ color: '#60647a', lineHeight: 1.7, margin: '0 0 24px' }}>
            نعتذر، حدث خطأ غير متوقع. حاول مرة أخرى.
            <br />
            Sorry, an unexpected error occurred. Please try again.
          </p>
          <button
            onClick={reset}
            style={{
              cursor: 'pointer',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 22px',
              fontSize: '15px',
              fontWeight: 600,
              color: '#ffffff',
              backgroundColor: '#4f46e5',
            }}
          >
            حاول مرة أخرى · Try again
          </button>
        </div>
      </body>
    </html>
  )
}

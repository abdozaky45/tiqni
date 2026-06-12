'use client'
import { useEffect } from 'react'
import { captureAttribution } from '@/lib/attribution'

/** Captures first-touch campaign attribution on the visitor's first page view. */
export function AttributionTracker() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}

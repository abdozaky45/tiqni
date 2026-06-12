import type { DevSpecialty } from '@tiqni/types'

/**
 * Cohesive, accessible category coding for engineering specialty.
 * Used by both the team cards and the project stack labels so the
 * frontend / backend / full-stack language stays consistent site-wide.
 */
export const SPECIALTY_BADGE: Record<DevSpecialty, string> = {
  frontend:
    'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25',
  backend:
    'bg-teal-50 text-teal-700 ring-teal-600/20 dark:bg-teal-500/10 dark:text-teal-300 dark:ring-teal-400/25',
  fullstack:
    'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/25',
}

export const SPECIALTY_DOT: Record<DevSpecialty, string> = {
  frontend: 'bg-amber-500',
  backend: 'bg-teal-500',
  fullstack: 'bg-rose-500',
}

export const SPECIALTY_ORDER: DevSpecialty[] = ['frontend', 'backend', 'fullstack']

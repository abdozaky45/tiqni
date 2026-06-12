import type { I18nField, Locale, LocalizedString } from '@tiqni/types'

/** Pick the right locale value from a field that may be legacy string or {ar, en}. */
export function pick(field: I18nField | undefined | null, locale: Locale): string {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field[locale] || field.ar || field.en || ''
}

/** Always return a {ar, en} object — used by admin forms when loading existing values. */
export function toLocalized(field: I18nField | undefined | null): LocalizedString {
  if (!field) return { ar: '', en: '' }
  if (typeof field === 'string') return { ar: field, en: '' }
  return { ar: field.ar || '', en: field.en || '' }
}

export function isEmpty(field: I18nField | undefined | null): boolean {
  if (!field) return true
  if (typeof field === 'string') return field.trim() === ''
  return !(field.ar || '').trim() && !(field.en || '').trim()
}

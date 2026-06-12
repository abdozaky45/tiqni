import { SchemaTypes } from 'mongoose'

export interface LocalizedString {
  ar: string
  en: string
}

export type I18nField = string | LocalizedString

/** Mongoose @Prop type for fields that accept either a legacy string or {ar, en}. */
export const I18N_TYPE = SchemaTypes.Mixed

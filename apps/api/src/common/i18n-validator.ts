import { registerDecorator, ValidationOptions } from 'class-validator'

/** Accept either a non-empty string or an object {ar, en}. */
export function IsI18nField(validationOptions?: ValidationOptions) {
  // eslint-disable-next-line @typescript-eslint/ban-types
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isI18nField',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          if (typeof value === 'string') return value.length > 0
          if (
            typeof value === 'object' &&
            value !== null &&
            'ar' in value &&
            'en' in value
          ) {
            const v = value as { ar: unknown; en: unknown }
            return typeof v.ar === 'string' && typeof v.en === 'string'
          }
          return false
        },
        defaultMessage() {
          return `${propertyName} must be a non-empty string or { ar, en } object`
        },
      },
    })
  }
}

import { IsBoolean, IsInt, IsOptional } from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class CreateFaqDto {
  @IsI18nField() question!: I18nField
  @IsI18nField() answer!: I18nField
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

export class UpdateFaqDto {
  @IsOptional() @IsI18nField() question?: I18nField
  @IsOptional() @IsI18nField() answer?: I18nField
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

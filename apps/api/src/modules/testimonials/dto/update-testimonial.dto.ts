import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class UpdateTestimonialDto {
  @IsOptional() @IsI18nField() clientName?: I18nField
  @IsOptional() @IsI18nField() clientTitle?: I18nField
  @IsOptional() @IsI18nField() content?: I18nField
  @IsOptional() @IsString() avatar?: string
  @IsOptional() @IsInt() @Min(1) @Max(5) rating?: number
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

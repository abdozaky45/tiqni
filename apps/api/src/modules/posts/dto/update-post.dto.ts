import {
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
} from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class UpdatePostDto {
  @IsOptional() @IsI18nField() title?: I18nField
  @IsOptional() @IsI18nField() content?: I18nField
  @IsOptional() @IsI18nField() excerpt?: I18nField
  @IsOptional() @IsString() coverImage?: string
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[]
  @IsOptional() @IsBoolean() isPublished?: boolean
  @IsOptional() @IsString() slug?: string
}

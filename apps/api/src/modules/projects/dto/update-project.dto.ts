import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class UpdateProjectDto {
  @IsOptional() @IsI18nField() title?: I18nField
  @IsOptional() @IsString() slug?: string
  @IsOptional() @IsI18nField() description?: I18nField
  @IsOptional() @IsString() image?: string
  @IsOptional() @IsArray() @IsString({ each: true }) gallery?: string[]
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[]

  @IsOptional()
  @IsIn(['web', 'mobile', 'ecommerce', 'other'])
  category?: 'web' | 'mobile' | 'ecommerce' | 'other'

  @IsOptional()
  @IsIn(['frontend', 'backend', 'fullstack'])
  stackType?: 'frontend' | 'backend' | 'fullstack'

  @IsOptional() @IsUrl() liveUrl?: string
  @IsOptional() @IsUrl() repoUrl?: string
  @IsOptional() @IsI18nField() clientName?: I18nField
  @IsOptional() @IsI18nField() challenge?: I18nField
  @IsOptional() @IsI18nField() solution?: I18nField
  @IsOptional() @IsI18nField() results?: I18nField
  @IsOptional() @IsI18nField() longContent?: I18nField

  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

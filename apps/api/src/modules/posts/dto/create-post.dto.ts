import {
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
} from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class CreatePostDto {
  @IsI18nField()
  title!: I18nField

  @IsI18nField()
  content!: I18nField

  @IsI18nField()
  excerpt!: I18nField

  @IsString()
  coverImage!: string

  @IsArray()
  @IsString({ each: true })
  tags!: string[]

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean

  @IsOptional()
  @IsString()
  slug?: string
}

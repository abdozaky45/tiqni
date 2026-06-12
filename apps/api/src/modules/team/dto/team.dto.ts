import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class CreateTeamMemberDto {
  @IsI18nField() name!: I18nField
  @IsI18nField() role!: I18nField
  @IsOptional() @IsI18nField() bio?: I18nField
  @IsOptional() @IsString() avatar?: string
  @IsOptional() @IsString() linkedinUrl?: string
  @IsOptional() @IsString() twitterUrl?: string
  @IsOptional() @IsString() githubUrl?: string
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

export class UpdateTeamMemberDto {
  @IsOptional() @IsI18nField() name?: I18nField
  @IsOptional() @IsI18nField() role?: I18nField
  @IsOptional() @IsI18nField() bio?: I18nField
  @IsOptional() @IsString() avatar?: string
  @IsOptional() @IsString() linkedinUrl?: string
  @IsOptional() @IsString() twitterUrl?: string
  @IsOptional() @IsString() githubUrl?: string
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

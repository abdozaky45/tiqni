import { IsOptional, IsString } from 'class-validator'
import { IsI18nField } from '../../../common/i18n-validator'
import type { I18nField } from '../../../common/i18n'

export class UpdateSettingsDto {
  @IsOptional() @IsString() statsProjects?: string
  @IsOptional() @IsString() statsClients?: string
  @IsOptional() @IsString() statsYears?: string
  @IsOptional() @IsString() statsTech?: string
  @IsOptional() @IsString() contactEmail?: string
  @IsOptional() @IsString() contactPhone?: string
  @IsOptional() @IsI18nField() contactAddress?: I18nField
  @IsOptional() @IsI18nField() contactIntro?: I18nField
  @IsOptional() @IsI18nField() footerTagline?: I18nField
  @IsOptional() @IsString() whatsappNumber?: string
  @IsOptional() @IsString() calendlyUrl?: string
  @IsOptional() @IsString() leadMagnetUrl?: string
  @IsOptional() @IsI18nField() leadMagnetTitle?: I18nField
  @IsOptional() @IsString() linkedinUrl?: string
  @IsOptional() @IsString() twitterUrl?: string
  @IsOptional() @IsString() instagramUrl?: string
}

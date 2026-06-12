import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'

export class CreateContactDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string

  @IsEmail()
  email!: string

  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string

  @IsIn(['web', 'mobile', 'consulting', 'marketing', 'other'])
  serviceType!: 'web' | 'mobile' | 'consulting' | 'marketing' | 'other'

  @IsString()
  @MinLength(5)
  @MaxLength(5000)
  message!: string

  @IsOptional()
  @IsString()
  @MaxLength(200)
  utmSource?: string

  @IsOptional()
  @IsString()
  @MaxLength(200)
  utmMedium?: string

  @IsOptional()
  @IsString()
  @MaxLength(200)
  utmCampaign?: string

  @IsOptional()
  @IsString()
  @MaxLength(500)
  referrer?: string

  @IsOptional()
  @IsString()
  @MaxLength(500)
  landingPage?: string
}

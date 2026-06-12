import { IsBoolean, IsInt, IsOptional, IsString, MinLength } from 'class-validator'

export class CreateClientLogoDto {
  @IsString() @MinLength(1) name!: string
  @IsString() logo!: string
  @IsOptional() @IsString() websiteUrl?: string
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

export class UpdateClientLogoDto {
  @IsOptional() @IsString() @MinLength(1) name?: string
  @IsOptional() @IsString() logo?: string
  @IsOptional() @IsString() websiteUrl?: string
  @IsOptional() @IsBoolean() isVisible?: boolean
  @IsOptional() @IsInt() order?: number
}

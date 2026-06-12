import { IsEmail, IsIn, IsOptional } from 'class-validator'

export class SubscribeDto {
  @IsEmail()
  email!: string

  @IsOptional()
  @IsIn(['newsletter', 'lead_magnet'])
  source?: 'newsletter' | 'lead_magnet'
}

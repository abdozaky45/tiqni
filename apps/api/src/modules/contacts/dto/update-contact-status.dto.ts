import { IsArray, IsDateString, IsIn, IsOptional, IsString } from 'class-validator'

export class UpdateContactStatusDto {
  @IsOptional()
  @IsIn(['new', 'in_review', 'done'])
  status?: 'new' | 'in_review' | 'done'

  @IsOptional()
  @IsString()
  notes?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]

  @IsOptional()
  @IsDateString()
  followUpAt?: string
}

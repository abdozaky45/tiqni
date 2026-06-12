import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type ProjectDocument = HydratedDocument<Project>

@Schema({ timestamps: true, collection: 'projects' })
export class Project {
  @Prop({ required: true, type: I18N_TYPE })
  title!: I18nField

  @Prop({ unique: true, sparse: true, trim: true, lowercase: true })
  slug?: string

  @Prop({ required: true, type: I18N_TYPE })
  description!: I18nField

  @Prop({ required: true })
  image!: string

  @Prop({ type: [String], default: [] })
  gallery!: string[]

  @Prop({ type: [String], default: [] })
  tags!: string[]

  @Prop({ required: true, enum: ['web', 'mobile', 'ecommerce', 'other'] })
  category!: string

  @Prop({ enum: ['frontend', 'backend', 'fullstack'] })
  stackType?: string

  @Prop()
  liveUrl?: string

  @Prop()
  repoUrl?: string

  @Prop({ type: I18N_TYPE })
  clientName?: I18nField

  @Prop({ type: I18N_TYPE })
  challenge?: I18nField

  @Prop({ type: I18N_TYPE })
  solution?: I18nField

  @Prop({ type: I18N_TYPE })
  results?: I18nField

  @Prop({ type: I18N_TYPE })
  longContent?: I18nField

  @Prop({ default: true })
  isVisible!: boolean

  @Prop({ default: 0 })
  order!: number
}

export const ProjectSchema = SchemaFactory.createForClass(Project)

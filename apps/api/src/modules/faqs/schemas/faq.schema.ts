import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type FaqDocument = HydratedDocument<Faq>

@Schema({ timestamps: true, collection: 'faqs' })
export class Faq {
  @Prop({ required: true, type: I18N_TYPE })
  question!: I18nField

  @Prop({ required: true, type: I18N_TYPE })
  answer!: I18nField

  @Prop({ default: true })
  isVisible!: boolean

  @Prop({ default: 0 })
  order!: number
}

export const FaqSchema = SchemaFactory.createForClass(Faq)

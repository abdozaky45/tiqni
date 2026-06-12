import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type TestimonialDocument = HydratedDocument<Testimonial>

@Schema({ timestamps: { createdAt: true, updatedAt: false }, collection: 'testimonials' })
export class Testimonial {
  @Prop({ required: true, type: I18N_TYPE })
  clientName!: I18nField

  @Prop({ type: I18N_TYPE })
  clientTitle?: I18nField

  @Prop({ required: true, type: I18N_TYPE })
  content!: I18nField

  @Prop()
  avatar?: string

  @Prop({ required: true, min: 1, max: 5 })
  rating!: number

  @Prop({ default: true })
  isVisible!: boolean

  @Prop({ default: 0 })
  order!: number
}

export const TestimonialSchema = SchemaFactory.createForClass(Testimonial)

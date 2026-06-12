import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

export type ContactDocument = HydratedDocument<Contact>

@Schema({ timestamps: { createdAt: true, updatedAt: false }, collection: 'contacts' })
export class Contact {
  @Prop({ required: true, trim: true })
  name!: string

  @Prop({ required: true, trim: true, lowercase: true })
  email!: string

  @Prop({ trim: true })
  phone?: string

  @Prop({ required: true, enum: ['web', 'mobile', 'consulting', 'marketing', 'other'] })
  serviceType!: string

  @Prop({ required: true })
  message!: string

  @Prop({ enum: ['new', 'in_review', 'done'], default: 'new' })
  status!: string

  @Prop({ default: '' })
  notes!: string

  @Prop({ type: [String], default: [] })
  tags!: string[]

  @Prop()
  followUpAt?: Date

  /* Acquisition attribution — captured client-side on the visitor's first
     page view and submitted with the form, so every lead is traceable to
     the campaign that produced it. */
  @Prop({ trim: true })
  utmSource?: string

  @Prop({ trim: true })
  utmMedium?: string

  @Prop({ trim: true })
  utmCampaign?: string

  @Prop({ trim: true })
  referrer?: string

  @Prop({ trim: true })
  landingPage?: string
}

export const ContactSchema = SchemaFactory.createForClass(Contact)

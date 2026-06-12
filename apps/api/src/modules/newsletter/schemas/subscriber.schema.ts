import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

export type SubscriberDocument = HydratedDocument<Subscriber>

@Schema({ timestamps: { createdAt: true, updatedAt: false }, collection: 'subscribers' })
export class Subscriber {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string

  @Prop({ enum: ['newsletter', 'lead_magnet'], default: 'newsletter' })
  source!: string

  @Prop({ default: true })
  isActive!: boolean
}

export const SubscriberSchema = SchemaFactory.createForClass(Subscriber)

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'

export type ClientLogoDocument = HydratedDocument<ClientLogo>

@Schema({ timestamps: true, collection: 'client_logos' })
export class ClientLogo {
  @Prop({ required: true }) name!: string
  @Prop({ required: true }) logo!: string
  @Prop() websiteUrl?: string
  @Prop({ default: true }) isVisible!: boolean
  @Prop({ default: 0 }) order!: number
}

export const ClientLogoSchema = SchemaFactory.createForClass(ClientLogo)

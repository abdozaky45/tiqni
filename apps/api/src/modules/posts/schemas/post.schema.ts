import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type PostDocument = HydratedDocument<Post>

@Schema({ timestamps: true, collection: 'posts' })
export class Post {
  @Prop({ required: true, type: I18N_TYPE })
  title!: I18nField

  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  slug!: string

  @Prop({ required: true, type: I18N_TYPE })
  content!: I18nField

  @Prop({ required: true, type: I18N_TYPE })
  excerpt!: I18nField

  @Prop({ required: true })
  coverImage!: string

  @Prop({ type: [String], default: [] })
  tags!: string[]

  @Prop({ default: false })
  isPublished!: boolean

  @Prop()
  publishedAt?: Date
}

export const PostSchema = SchemaFactory.createForClass(Post)

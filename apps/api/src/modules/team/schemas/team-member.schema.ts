import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type TeamMemberDocument = HydratedDocument<TeamMember>

@Schema({ timestamps: true, collection: 'team_members' })
export class TeamMember {
  @Prop({ required: true, type: I18N_TYPE }) name!: I18nField
  @Prop({ required: true, type: I18N_TYPE }) role!: I18nField
  @Prop({ type: I18N_TYPE }) bio?: I18nField
  @Prop() avatar?: string
  @Prop() linkedinUrl?: string
  @Prop() twitterUrl?: string
  @Prop() githubUrl?: string
  @Prop({ default: true }) isVisible!: boolean
  @Prop({ default: 0 }) order!: number
}

export const TeamMemberSchema = SchemaFactory.createForClass(TeamMember)

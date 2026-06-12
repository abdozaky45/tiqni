import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument } from 'mongoose'
import { I18N_TYPE, type I18nField } from '../../../common/i18n'

export type SettingsDocument = HydratedDocument<Settings>

@Schema({ timestamps: true, collection: 'settings' })
export class Settings {
  @Prop({ default: '80+' })
  statsProjects!: string

  @Prop({ default: '50+' })
  statsClients!: string

  @Prop({ default: '3+' })
  statsYears!: string

  @Prop({ default: '20+' })
  statsTech!: string

  @Prop({ default: 'hello@tiqni.com' })
  contactEmail!: string

  @Prop({ default: '+966 5X XXX XXXX' })
  contactPhone!: string

  @Prop({
    type: I18N_TYPE,
    default: { ar: 'الرياض، المملكة العربية السعودية', en: 'Riyadh, Saudi Arabia' },
  })
  contactAddress!: I18nField

  @Prop({
    type: I18N_TYPE,
    default: {
      ar: 'ابعث لنا تفاصيل مشروعك، وراح يتواصل معك أحد فريقنا خلال 24 ساعة.',
      en: "Send us your project details and one of our team will reach out within 24 hours.",
    },
  })
  contactIntro!: I18nField

  @Prop({
    type: I18N_TYPE,
    default: {
      ar: 'صُنع بشغف في المملكة العربية السعودية.',
      en: 'Made with passion in Saudi Arabia.',
    },
  })
  footerTagline!: I18nField

  @Prop({ default: '' })
  whatsappNumber!: string

  @Prop({ default: '' })
  calendlyUrl!: string

  @Prop({ default: '' })
  leadMagnetUrl!: string

  @Prop({
    type: I18N_TYPE,
    default: { ar: 'دليلك المجاني: بناء MVP في 14 يوم', en: 'Free guide: Build an MVP in 14 days' },
  })
  leadMagnetTitle!: I18nField

  @Prop({ default: '' })
  linkedinUrl!: string

  @Prop({ default: '' })
  twitterUrl!: string

  @Prop({ default: '' })
  instagramUrl!: string
}

export const SettingsSchema = SchemaFactory.createForClass(Settings)

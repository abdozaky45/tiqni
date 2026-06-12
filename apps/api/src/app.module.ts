import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthModule } from './modules/auth/auth.module'
import { UploadModule } from './modules/upload/upload.module'
import { ContactsModule } from './modules/contacts/contacts.module'
import { ProjectsModule } from './modules/projects/projects.module'
import { PostsModule } from './modules/posts/posts.module'
import { TestimonialsModule } from './modules/testimonials/testimonials.module'
import { MailModule } from './modules/mail/mail.module'
import { SettingsModule } from './modules/settings/settings.module'
import { FaqsModule } from './modules/faqs/faqs.module'
import { TeamModule } from './modules/team/team.module'
import { ClientLogosModule } from './modules/client-logos/client-logos.module'
import { NewsletterModule } from './modules/newsletter/newsletter.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI') || 'mongodb://localhost:27017/tiqni',
      }),
    }),
    MailModule,
    AuthModule,
    UploadModule,
    ContactsModule,
    ProjectsModule,
    PostsModule,
    TestimonialsModule,
    SettingsModule,
    FaqsModule,
    TeamModule,
    ClientLogosModule,
    NewsletterModule,
  ],
})
export class AppModule {}

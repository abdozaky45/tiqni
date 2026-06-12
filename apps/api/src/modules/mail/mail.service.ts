import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import * as nodemailer from 'nodemailer'

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name)
  private transporter: nodemailer.Transporter | null = null

  constructor(private readonly config: ConfigService) {
    const host = this.config.get<string>('MAIL_HOST')
    const port = this.config.get<string>('MAIL_PORT')
    const user = this.config.get<string>('MAIL_USER')
    const pass = this.config.get<string>('MAIL_PASS')

    if (host && user && pass) {
      this.transporter = nodemailer.createTransport({
        host,
        port: port ? Number(port) : 587,
        secure: false,
        auth: { user, pass },
      })
    } else {
      this.logger.warn('Mail transport not configured; emails will be logged only.')
    }
  }

  async sendNewContactNotification(contact: {
    name: string
    email: string
    phone?: string
    serviceType: string
    message: string
  }): Promise<void> {
    const to = this.config.get<string>('ADMIN_NOTIFICATION_EMAIL') || 'admin@tiqni.com'
    const from = this.config.get<string>('MAIL_FROM') || 'noreply@tiqni.com'
    const subject = `طلب جديد من ${contact.name}`
    const html = `
      <h2>طلب جديد عبر موقع تقني</h2>
      <p><strong>الاسم:</strong> ${contact.name}</p>
      <p><strong>الإيميل:</strong> ${contact.email}</p>
      <p><strong>الهاتف:</strong> ${contact.phone || '-'}</p>
      <p><strong>نوع الخدمة:</strong> ${contact.serviceType}</p>
      <p><strong>الرسالة:</strong></p>
      <p>${contact.message.replace(/\n/g, '<br/>')}</p>
    `

    if (!this.transporter) {
      this.logger.log(`[MAIL DISABLED] would send to ${to}: ${subject}`)
      return
    }

    try {
      await this.transporter.sendMail({ from, to, subject, html })
    } catch (err) {
      this.logger.error('Failed to send notification email', err as Error)
    }
  }
}

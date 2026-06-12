import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Contact, ContactDocument } from './schemas/contact.schema'
import { CreateContactDto } from './dto/create-contact.dto'
import { UpdateContactStatusDto } from './dto/update-contact-status.dto'
import { MailService } from '../mail/mail.service'

@Injectable()
export class ContactsService {
  constructor(
    @InjectModel(Contact.name) private readonly contactModel: Model<ContactDocument>,
    private readonly mail: MailService,
  ) {}

  async create(dto: CreateContactDto): Promise<ContactDocument> {
    const contact = await this.contactModel.create({ ...dto, status: 'new' })
    await this.mail.sendNewContactNotification({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      serviceType: dto.serviceType,
      message: dto.message,
    })
    return contact
  }

  findAll(): Promise<ContactDocument[]> {
    return this.contactModel.find().sort({ createdAt: -1 }).exec()
  }

  async update(id: string, dto: UpdateContactStatusDto): Promise<ContactDocument> {
    const patch: Record<string, unknown> = {}
    if (dto.status !== undefined) patch.status = dto.status
    if (dto.notes !== undefined) patch.notes = dto.notes
    if (dto.tags !== undefined) patch.tags = dto.tags
    if (dto.followUpAt !== undefined) patch.followUpAt = new Date(dto.followUpAt)

    const updated = await this.contactModel.findByIdAndUpdate(id, patch, { new: true }).exec()
    if (!updated) throw new NotFoundException('Contact not found')
    return updated
  }
}

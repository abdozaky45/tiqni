import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Subscriber, SubscriberDocument } from './schemas/subscriber.schema'
import { SubscribeDto } from './dto/subscribe.dto'

@Injectable()
export class NewsletterService {
  constructor(
    @InjectModel(Subscriber.name) private readonly model: Model<SubscriberDocument>,
  ) {}

  async subscribe(dto: SubscribeDto): Promise<{ ok: true }> {
    const email = dto.email.toLowerCase()
    const source = dto.source || 'newsletter'
    await this.model
      .findOneAndUpdate(
        { email },
        { $set: { email, source, isActive: true } },
        { upsert: true, new: true },
      )
      .exec()
    return { ok: true }
  }

  findAll(): Promise<SubscriberDocument[]> {
    return this.model.find().sort({ createdAt: -1 }).exec()
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    await this.model.findByIdAndDelete(id).exec()
    return { deleted: true }
  }
}

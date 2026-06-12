import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Faq, FaqDocument } from './schemas/faq.schema'
import { CreateFaqDto, UpdateFaqDto } from './dto/faq.dto'

@Injectable()
export class FaqsService {
  constructor(@InjectModel(Faq.name) private readonly model: Model<FaqDocument>) {}

  findVisible() {
    return this.model.find({ isVisible: true }).sort({ order: 1, createdAt: -1 }).exec()
  }

  findAll() {
    return this.model.find().sort({ order: 1, createdAt: -1 }).exec()
  }

  create(dto: CreateFaqDto) {
    return this.model.create(dto)
  }

  async update(id: string, dto: UpdateFaqDto) {
    const u = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec()
    if (!u) throw new NotFoundException('FAQ not found')
    return u
  }

  async remove(id: string) {
    const r = await this.model.findByIdAndDelete(id).exec()
    if (!r) throw new NotFoundException('FAQ not found')
    return { deleted: true }
  }
}

import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Testimonial, TestimonialDocument } from './schemas/testimonial.schema'
import { CreateTestimonialDto } from './dto/create-testimonial.dto'
import { UpdateTestimonialDto } from './dto/update-testimonial.dto'

@Injectable()
export class TestimonialsService {
  constructor(
    @InjectModel(Testimonial.name) private readonly model: Model<TestimonialDocument>,
  ) {}

  findVisible(): Promise<TestimonialDocument[]> {
    return this.model.find({ isVisible: true }).sort({ order: 1, createdAt: -1 }).exec()
  }

  findAll(): Promise<TestimonialDocument[]> {
    return this.model.find().sort({ order: 1, createdAt: -1 }).exec()
  }

  create(dto: CreateTestimonialDto): Promise<TestimonialDocument> {
    return this.model.create(dto)
  }

  async update(id: string, dto: UpdateTestimonialDto): Promise<TestimonialDocument> {
    const updated = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec()
    if (!updated) throw new NotFoundException('Testimonial not found')
    return updated
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const res = await this.model.findByIdAndDelete(id).exec()
    if (!res) throw new NotFoundException('Testimonial not found')
    return { deleted: true }
  }
}

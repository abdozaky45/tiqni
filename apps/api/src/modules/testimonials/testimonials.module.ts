import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthModule } from '../auth/auth.module'
import { Testimonial, TestimonialSchema } from './schemas/testimonial.schema'
import { TestimonialsController } from './testimonials.controller'
import { TestimonialsService } from './testimonials.service'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Testimonial.name, schema: TestimonialSchema }]),
    AuthModule,
  ],
  controllers: [TestimonialsController],
  providers: [TestimonialsService],
})
export class TestimonialsModule {}

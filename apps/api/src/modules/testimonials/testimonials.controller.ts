import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common'
import { TestimonialsService } from './testimonials.service'
import { CreateTestimonialDto } from './dto/create-testimonial.dto'
import { UpdateTestimonialDto } from './dto/update-testimonial.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class TestimonialsController {
  constructor(private readonly service: TestimonialsService) {}

  @Get('testimonials')
  publicList() {
    return this.service.findVisible()
  }

  @Get('admin/testimonials')
  @UseGuards(JwtAuthGuard)
  adminList() {
    return this.service.findAll()
  }

  @Post('admin/testimonials')
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateTestimonialDto) {
    return this.service.create(dto)
  }

  @Patch('admin/testimonials/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateTestimonialDto) {
    return this.service.update(id, dto)
  }

  @Delete('admin/testimonials/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.service.remove(id)
  }
}

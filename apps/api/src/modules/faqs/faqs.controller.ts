import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { FaqsService } from './faqs.service'
import { CreateFaqDto, UpdateFaqDto } from './dto/faq.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class FaqsController {
  constructor(private readonly service: FaqsService) {}

  @Get('faqs') publicList() { return this.service.findVisible() }
  @Get('admin/faqs') @UseGuards(JwtAuthGuard) adminList() { return this.service.findAll() }
  @Post('admin/faqs') @UseGuards(JwtAuthGuard) create(@Body() dto: CreateFaqDto) { return this.service.create(dto) }
  @Patch('admin/faqs/:id') @UseGuards(JwtAuthGuard) update(@Param('id') id: string, @Body() dto: UpdateFaqDto) { return this.service.update(id, dto) }
  @Delete('admin/faqs/:id') @UseGuards(JwtAuthGuard) remove(@Param('id') id: string) { return this.service.remove(id) }
}

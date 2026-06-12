import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common'
import { NewsletterService } from './newsletter.service'
import { SubscribeDto } from './dto/subscribe.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RateLimitGuard } from '../../common/rate-limit.guard'

@Controller()
export class NewsletterController {
  constructor(private readonly service: NewsletterService) {}

  @Post('newsletter/subscribe')
  @UseGuards(RateLimitGuard)
  subscribe(@Body() dto: SubscribeDto) {
    return this.service.subscribe(dto)
  }

  @Get('admin/subscribers')
  @UseGuards(JwtAuthGuard)
  list() {
    return this.service.findAll()
  }

  @Delete('admin/subscribers/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.service.remove(id)
  }
}

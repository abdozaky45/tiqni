import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ContactsService } from './contacts.service'
import { CreateContactDto } from './dto/create-contact.dto'
import { UpdateContactStatusDto } from './dto/update-contact-status.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RateLimitGuard } from '../../common/rate-limit.guard'

@Controller()
export class ContactsController {
  constructor(private readonly contacts: ContactsService) {}

  @Post('contacts')
  @UseGuards(RateLimitGuard)
  create(@Body() dto: CreateContactDto) {
    return this.contacts.create(dto)
  }

  @Get('admin/contacts')
  @UseGuards(JwtAuthGuard)
  list() {
    return this.contacts.findAll()
  }

  @Patch('admin/contacts/:id/status')
  @UseGuards(JwtAuthGuard)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateContactStatusDto) {
    return this.contacts.update(id, dto)
  }

  @Patch('admin/contacts/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateContactStatusDto) {
    return this.contacts.update(id, dto)
  }
}

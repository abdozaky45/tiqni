import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common'
import { SettingsService } from './settings.service'
import { UpdateSettingsDto } from './dto/update-settings.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get('settings')
  publicGet() {
    return this.service.get()
  }

  @Get('admin/settings')
  @UseGuards(JwtAuthGuard)
  adminGet() {
    return this.service.get()
  }

  @Patch('admin/settings')
  @UseGuards(JwtAuthGuard)
  update(@Body() dto: UpdateSettingsDto) {
    return this.service.update(dto)
  }
}

import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ClientLogosService } from './client-logos.service'
import { CreateClientLogoDto, UpdateClientLogoDto } from './dto/client-logo.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class ClientLogosController {
  constructor(private readonly service: ClientLogosService) {}

  @Get('client-logos') publicList() { return this.service.findVisible() }
  @Get('admin/client-logos') @UseGuards(JwtAuthGuard) adminList() { return this.service.findAll() }
  @Post('admin/client-logos') @UseGuards(JwtAuthGuard) create(@Body() dto: CreateClientLogoDto) { return this.service.create(dto) }
  @Patch('admin/client-logos/:id') @UseGuards(JwtAuthGuard) update(@Param('id') id: string, @Body() dto: UpdateClientLogoDto) { return this.service.update(id, dto) }
  @Delete('admin/client-logos/:id') @UseGuards(JwtAuthGuard) remove(@Param('id') id: string) { return this.service.remove(id) }
}

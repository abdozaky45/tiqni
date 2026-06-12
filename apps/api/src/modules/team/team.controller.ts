import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { TeamService } from './team.service'
import { CreateTeamMemberDto, UpdateTeamMemberDto } from './dto/team.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class TeamController {
  constructor(private readonly service: TeamService) {}

  @Get('team') publicList() { return this.service.findVisible() }
  @Get('admin/team') @UseGuards(JwtAuthGuard) adminList() { return this.service.findAll() }
  @Post('admin/team') @UseGuards(JwtAuthGuard) create(@Body() dto: CreateTeamMemberDto) { return this.service.create(dto) }
  @Patch('admin/team/:id') @UseGuards(JwtAuthGuard) update(@Param('id') id: string, @Body() dto: UpdateTeamMemberDto) { return this.service.update(id, dto) }
  @Delete('admin/team/:id') @UseGuards(JwtAuthGuard) remove(@Param('id') id: string) { return this.service.remove(id) }
}

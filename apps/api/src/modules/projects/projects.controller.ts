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
import { ProjectsService } from './projects.service'
import { CreateProjectDto } from './dto/create-project.dto'
import { UpdateProjectDto } from './dto/update-project.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get('projects')
  publicList() {
    return this.projects.findVisible()
  }

  @Get('projects/:slug')
  publicGet(@Param('slug') slug: string) {
    return this.projects.findBySlug(slug)
  }

  @Get('admin/projects')
  @UseGuards(JwtAuthGuard)
  adminList() {
    return this.projects.findAll()
  }

  @Post('admin/projects')
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateProjectDto) {
    return this.projects.create(dto)
  }

  @Patch('admin/projects/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projects.update(id, dto)
  }

  @Delete('admin/projects/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.projects.remove(id)
  }
}

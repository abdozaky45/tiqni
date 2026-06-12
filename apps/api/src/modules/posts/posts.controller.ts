import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post as HttpPost,
  UseGuards,
} from '@nestjs/common'
import { PostsService } from './posts.service'
import { CreatePostDto } from './dto/create-post.dto'
import { UpdatePostDto } from './dto/update-post.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Controller()
export class PostsController {
  constructor(private readonly posts: PostsService) {}

  @Get('posts')
  publicList() {
    return this.posts.findPublished()
  }

  @Get('posts/:slug')
  publicGet(@Param('slug') slug: string) {
    return this.posts.findBySlug(slug)
  }

  @Get('admin/posts')
  @UseGuards(JwtAuthGuard)
  adminList() {
    return this.posts.findAll()
  }

  @HttpPost('admin/posts')
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreatePostDto) {
    return this.posts.create(dto)
  }

  @Patch('admin/posts/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.posts.update(id, dto)
  }

  @Delete('admin/posts/:id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.posts.remove(id)
  }
}

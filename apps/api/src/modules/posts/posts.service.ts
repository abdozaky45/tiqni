import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import slugify from 'slugify'
import { Post, PostDocument } from './schemas/post.schema'
import { CreatePostDto } from './dto/create-post.dto'
import { UpdatePostDto } from './dto/update-post.dto'
import type { I18nField } from '../../common/i18n'

function pickEn(field: I18nField | undefined): string {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field.en || field.ar || ''
}

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private readonly postModel: Model<PostDocument>) {}

  findPublished(): Promise<PostDocument[]> {
    return this.postModel.find({ isPublished: true }).sort({ publishedAt: -1, createdAt: -1 }).exec()
  }

  async findBySlug(slug: string): Promise<PostDocument> {
    const post = await this.postModel.findOne({ slug, isPublished: true }).exec()
    if (!post) throw new NotFoundException('Post not found')
    return post
  }

  findAll(): Promise<PostDocument[]> {
    return this.postModel.find().sort({ createdAt: -1 }).exec()
  }

  async create(dto: CreatePostDto): Promise<PostDocument> {
    const slug = dto.slug?.trim() || (await this.uniqueSlug(pickEn(dto.title)))
    const isPublished = dto.isPublished ?? false
    return this.postModel.create({
      ...dto,
      slug,
      isPublished,
      publishedAt: isPublished ? new Date() : undefined,
    })
  }

  async update(id: string, dto: UpdatePostDto): Promise<PostDocument> {
    const existing = await this.postModel.findById(id).exec()
    if (!existing) throw new NotFoundException('Post not found')

    const patch: Record<string, unknown> = { ...dto }
    if (dto.slug) patch.slug = slugify(dto.slug, { lower: true, strict: true })
    if (dto.isPublished === true && !existing.publishedAt) patch.publishedAt = new Date()

    Object.assign(existing, patch)
    await existing.save()
    return existing
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const res = await this.postModel.findByIdAndDelete(id).exec()
    if (!res) throw new NotFoundException('Post not found')
    return { deleted: true }
  }

  private async uniqueSlug(title: string): Promise<string> {
    const base = slugify(title, { lower: true, strict: true }) || 'post'
    let candidate = base
    let n = 1
    while (await this.postModel.exists({ slug: candidate })) {
      n += 1
      candidate = `${base}-${n}`
    }
    return candidate
  }
}

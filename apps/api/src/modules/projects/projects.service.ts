import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import slugify from 'slugify'
import { Project, ProjectDocument } from './schemas/project.schema'
import { CreateProjectDto } from './dto/create-project.dto'
import { UpdateProjectDto } from './dto/update-project.dto'
import type { I18nField } from '../../common/i18n'

function pickEn(field: I18nField | undefined): string {
  if (!field) return ''
  if (typeof field === 'string') return field
  return field.en || field.ar || ''
}

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
  ) {}

  findVisible(): Promise<ProjectDocument[]> {
    return this.projectModel.find({ isVisible: true }).sort({ order: 1, createdAt: -1 }).exec()
  }

  async findBySlug(slug: string): Promise<ProjectDocument> {
    const p = await this.projectModel.findOne({ slug, isVisible: true }).exec()
    if (!p) throw new NotFoundException('Project not found')
    return p
  }

  findAll(): Promise<ProjectDocument[]> {
    return this.projectModel.find().sort({ order: 1, createdAt: -1 }).exec()
  }

  async create(dto: CreateProjectDto): Promise<ProjectDocument> {
    const slug = dto.slug?.trim() || (await this.uniqueSlug(pickEn(dto.title)))
    return this.projectModel.create({ ...dto, slug })
  }

  async update(id: string, dto: UpdateProjectDto): Promise<ProjectDocument> {
    const patch: Record<string, unknown> = { ...dto }
    if (dto.slug) patch.slug = slugify(dto.slug, { lower: true, strict: true })
    const updated = await this.projectModel.findByIdAndUpdate(id, patch, { new: true }).exec()
    if (!updated) throw new NotFoundException('Project not found')
    return updated
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const res = await this.projectModel.findByIdAndDelete(id).exec()
    if (!res) throw new NotFoundException('Project not found')
    return { deleted: true }
  }

  private async uniqueSlug(text: string): Promise<string> {
    const base = slugify(text || 'project', { lower: true, strict: true }) || 'project'
    let candidate = base
    let n = 1
    while (await this.projectModel.exists({ slug: candidate })) {
      n += 1
      candidate = `${base}-${n}`
    }
    return candidate
  }
}

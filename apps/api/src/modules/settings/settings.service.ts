import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Settings, SettingsDocument } from './schemas/settings.schema'
import { UpdateSettingsDto } from './dto/update-settings.dto'

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Settings.name) private readonly model: Model<SettingsDocument>,
  ) {}

  async get(): Promise<SettingsDocument> {
    const existing = await this.model.findOne().exec()
    if (existing) return existing
    return this.model.create({})
  }

  async update(dto: UpdateSettingsDto): Promise<SettingsDocument> {
    const current = await this.get()
    Object.assign(current, dto)
    await current.save()
    return current
  }
}

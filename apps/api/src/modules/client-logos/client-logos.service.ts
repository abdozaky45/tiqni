import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { ClientLogo, ClientLogoDocument } from './schemas/client-logo.schema'
import { CreateClientLogoDto, UpdateClientLogoDto } from './dto/client-logo.dto'

@Injectable()
export class ClientLogosService {
  constructor(
    @InjectModel(ClientLogo.name) private readonly model: Model<ClientLogoDocument>,
  ) {}

  findVisible() {
    return this.model.find({ isVisible: true }).sort({ order: 1, createdAt: -1 }).exec()
  }
  findAll() {
    return this.model.find().sort({ order: 1, createdAt: -1 }).exec()
  }
  create(dto: CreateClientLogoDto) {
    return this.model.create(dto)
  }
  async update(id: string, dto: UpdateClientLogoDto) {
    const u = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec()
    if (!u) throw new NotFoundException('Client logo not found')
    return u
  }
  async remove(id: string) {
    const r = await this.model.findByIdAndDelete(id).exec()
    if (!r) throw new NotFoundException('Client logo not found')
    return { deleted: true }
  }
}

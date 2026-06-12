import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { TeamMember, TeamMemberDocument } from './schemas/team-member.schema'
import { CreateTeamMemberDto, UpdateTeamMemberDto } from './dto/team.dto'

@Injectable()
export class TeamService {
  constructor(
    @InjectModel(TeamMember.name) private readonly model: Model<TeamMemberDocument>,
  ) {}

  findVisible() {
    return this.model.find({ isVisible: true }).sort({ order: 1, createdAt: -1 }).exec()
  }
  findAll() {
    return this.model.find().sort({ order: 1, createdAt: -1 }).exec()
  }
  create(dto: CreateTeamMemberDto) {
    return this.model.create(dto)
  }
  async update(id: string, dto: UpdateTeamMemberDto) {
    const u = await this.model.findByIdAndUpdate(id, dto, { new: true }).exec()
    if (!u) throw new NotFoundException('Team member not found')
    return u
  }
  async remove(id: string) {
    const r = await this.model.findByIdAndDelete(id).exec()
    if (!r) throw new NotFoundException('Team member not found')
    return { deleted: true }
  }
}

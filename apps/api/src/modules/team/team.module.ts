import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthModule } from '../auth/auth.module'
import { TeamMember, TeamMemberSchema } from './schemas/team-member.schema'
import { TeamController } from './team.controller'
import { TeamService } from './team.service'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: TeamMember.name, schema: TeamMemberSchema }]),
    AuthModule,
  ],
  controllers: [TeamController],
  providers: [TeamService],
})
export class TeamModule {}

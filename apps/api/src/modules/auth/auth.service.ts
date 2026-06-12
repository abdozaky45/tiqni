import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import * as bcrypt from 'bcryptjs'
import { Admin, AdminDocument } from './schemas/admin.schema'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Admin.name) private readonly adminModel: Model<AdminDocument>,
    private readonly jwt: JwtService,
  ) {}

  async login(dto: LoginDto): Promise<{ accessToken: string; email: string }> {
    const admin = await this.adminModel.findOne({ email: dto.email.toLowerCase() }).exec()
    if (!admin) throw new UnauthorizedException('Invalid credentials')

    const ok = await bcrypt.compare(dto.password, admin.password)
    if (!ok) throw new UnauthorizedException('Invalid credentials')

    const accessToken = await this.jwt.signAsync({
      sub: admin._id.toString(),
      email: admin.email,
    })
    return { accessToken, email: admin.email }
  }
}

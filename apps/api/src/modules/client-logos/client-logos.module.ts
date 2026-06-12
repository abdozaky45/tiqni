import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { AuthModule } from '../auth/auth.module'
import { ClientLogo, ClientLogoSchema } from './schemas/client-logo.schema'
import { ClientLogosController } from './client-logos.controller'
import { ClientLogosService } from './client-logos.service'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ClientLogo.name, schema: ClientLogoSchema }]),
    AuthModule,
  ],
  controllers: [ClientLogosController],
  providers: [ClientLogosService],
})
export class ClientLogosModule {}

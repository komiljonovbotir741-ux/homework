import { Module } from '@nestjs/common';
import {ConfigModule} from "@nestjs/config"
import { PrismaModule } from './core/database/prisma.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { UsersModule } from './module/users/users.module.js';


@Module({
  imports:[ConfigModule.forRoot({ isGlobal: true }),PrismaModule, AuthModule,UsersModule]
})
export class AppModule {}

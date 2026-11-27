import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt'
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';

@Module({
  imports:[JwtModule.register({
    global: true,
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '1h'
      }
  })],
  controllers: [AuthController],
  providers: [AuthService,AuthGuard],
})
export class AuthModule {}

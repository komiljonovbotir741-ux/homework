import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { register,login } from './dto/create-auth.dto.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() payload: register) {
    return this.authService.register(payload);
  }
  @Post('login')
  login(@Body() payload: login) {
    return this.authService.login(payload);
  }

}

import { login, register } from './dto/create-auth.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(payload: register): Promise<{
        success: boolean;
        message: string;
        accessToken: string;
    }>;
    login(payload: login): Promise<{
        success: boolean;
        message: string;
        accessToke: string;
    }>;
}

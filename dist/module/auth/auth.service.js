var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(payload) {
        const existUser = await this.prisma.user.findFirst({ where: { email: payload.email } });
        if (existUser) {
            throw new ConflictException("Allready registered");
        }
        await this.prisma.user.create({
            data: payload
        });
        return {
            success: true,
            message: "Registered",
            accessToken: this.jwtService.sign({ email: payload.email, fullname: payload.fullname, role: payload.role }, { secret: process.env.JWT_SECRET })
        };
    }
    async login(payload) {
        let { email, password } = payload;
        let existUser = await this.prisma.user.findFirst({
            where: {
                email
            }
        });
        if (!existUser) {
            throw new NotFoundException("User not found with this email or password");
        }
        if (existUser.password != password) {
            throw new NotFoundException("User not found with this email or password");
        }
        return {
            success: true,
            message: "Succesfully login",
            accessToke: this.jwtService.sign({ email: existUser.email, fullname: existUser.fullname, role: existUser.role }, { secret: process.env.JWT_SECRET })
        };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map
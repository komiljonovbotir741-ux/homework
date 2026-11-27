import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { login, register } from './dto/create-auth.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';

@Injectable()
export class AuthService {
  constructor(private prisma:PrismaService,private jwtService:JwtService){}
  async register(payload: register) {
    const existUser=await this.prisma.user.findFirst({where:{email:payload.email}})
    if(existUser){
      throw new ConflictException("Allready registered")
    }
    await this.prisma.user.create({
      data:payload
    })
    return{
      success:true,
      message:"Registered",
      accessToken:this.jwtService.sign({email:payload.email,fullname:payload.fullname,role:payload.role},{secret:process.env.JWT_SECRET})
    }
  }
  async login(payload:login){
    let {email,password}=payload
    let existUser=await this.prisma.user.findFirst({
      where:{
        email
      }
    })

    if(!existUser){
      throw new NotFoundException("User not found with this email or password")
    }
    if(existUser.password!=password){
      throw new NotFoundException("User not found with this email or password")
    }

    return{
      success:true,
      message:"Succesfully login",
      accessToke:this.jwtService.sign({email:existUser.email,fullname:existUser.fullname,role:existUser.role},{secret:process.env.JWT_SECRET})
    }
  }
  
  
}

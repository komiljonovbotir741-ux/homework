import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../core/database/prisma.service.js";

@Injectable()
export class UsersService{
    constructor(private prisma:PrismaService){}

    async GetAllUsers(){
    let user=await this.prisma.user.findMany()

    return{
      success:true,
      data:user
    }
}
}
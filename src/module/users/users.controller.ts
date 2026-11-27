import { Controller, Get, UseGuards } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { AuthGuard } from "../../common/guard/auth.guard.js";
import { ApiBearerAuth } from "@nestjs/swagger";
import { RoleGuard } from "../../common/guard/role.guard.js";
import { Roles } from "../../common/decorator/roles.decorator.js";


@Controller('users')
export class UsersController{
    constructor(private readonly usersService:UsersService){}
    @ApiBearerAuth()
    @UseGuards(AuthGuard,RoleGuard)
    @Roles('superadmin')
    @Get('all')
    GetAllUsers(){
        return this.usersService.GetAllUsers()
    }
}
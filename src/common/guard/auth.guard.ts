import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private jwtService:JwtService){}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();

        let token=req.headers.authorization
        if(!token){
            throw new UnauthorizedException()
        }
        token=token.split(' ')[1]
        try {
            let users=this.jwtService.verify(token,{secret:process.env.JWT_SECRET})
            req.user=users

            return true
        } catch (error:any) {
        if (error.name === 'TokenExpiredError') {
            throw new UnauthorizedException('Token expired')
        }

        if (error.name === 'JsonWebTokenError') {
            throw new UnauthorizedException('Invalid token')
        } 
        throw new BadRequestException(error.message)
        }

    }
}
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class RoleGuard implements CanActivate {
    constructor(private reflector:Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest()
    let roles=this.reflector.get('roles',context.getHandler())
    if(!roles){
        return true
    }
    if(!roles.includes(req.user.role)){
        throw new ForbiddenException()
    }
    return true;
  }
}
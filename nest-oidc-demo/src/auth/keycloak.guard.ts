// auth/keycloak.guard.ts
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Request } from 'express';
import Keycloak from 'keycloak-connect';
import { keycloak } from './keycloak.instance';

@Injectable()
export class KeycloakGuard implements CanActivate {
  canActivate(context: ExecutionContext): Promise<boolean> {
    const req: Request = context.switchToHttp().getRequest();
    return new Promise((resolve) => {
      keycloak.protect()(req, req.res!, (err) => {
        resolve(!err);
      });
    });
  }
}

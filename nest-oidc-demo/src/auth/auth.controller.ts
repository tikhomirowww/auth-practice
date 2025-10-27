import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { keycloak } from './keycloak.instance';
import { keycloakConfig } from './keycloak.config';

interface AuthenticatedRequest extends Request {
  user?: any; // можно указать конкретный тип пользователя
  logout: (cb: (err: any) => void) => void;
}

@Controller('auth')
export class AuthController {
  @Get('login')
  @UseGuards(AuthGuard('oidc'))
  login() {
    // редирект на провайдера
  }

  @Get('callback')
  @UseGuards(AuthGuard('oidc'))
  callback(@Req() req: Request, @Res() res: Response) {
    //@ts-ignore
    console.log('req.user:', req.user);

    //@ts-ignore
    // const token = req.user.token; // your JWT from Keycloak
    // res.cookie('jwt', token, {
    //   httpOnly: true,
    //   secure: true, // true in production
    //   sameSite: 'lax',
    //   maxAge: 60 * 60 * 1000, // 1 hour
    // });
    res.redirect('http://localhost:5173/protected');
    // You could handle tokens here if you implement code exchange manually
    return { message: 'Logged in successfully!' };
  }

  @Get('me')
  me(@Req() req: AuthenticatedRequest) {
    console.log(req.user);

    return req.user;
    // return {
    //   userId: '123',
    //   username: 'john_doe',
    //   email: 'john_doe@example.com',
    // };
  }

  //   @Get('logout')
  //   logout(@Res() res: Response) {
  //     const redirectUri = 'http://localhost:3000'; // Where user should go after logout
  //     const logoutUrl = `${keycloakConfig['auth-server-url']}/realms/${keycloakConfig.realm}/protocol/openid-connect/logout?redirect_uri=${encodeURIComponent(
  //       redirectUri,
  //     )}`;
  //     res.redirect(logoutUrl);
  //   }

  @Get('logout')
  logout(@Res() res: Response) {
    const redirectUri = 'http://localhost:3000'; // must match Valid Redirect URIs
    const logoutUrl = `${keycloakConfig['auth-server-url']}/realms/${keycloakConfig.realm}/protocol/openid-connect/logout?redirect_uri=${encodeURIComponent(redirectUri)}`;
    res.redirect(logoutUrl);
  }
}

//http://localhost:3000/auth/login

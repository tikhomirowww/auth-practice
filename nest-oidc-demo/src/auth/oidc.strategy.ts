import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import axios from 'axios';
import { Request } from 'express';
import { Strategy } from 'passport-openidconnect';

@Injectable()
export class OidcStrategy extends PassportStrategy(Strategy, 'oidc') {
  constructor() {
    super({
      issuer: 'http://localhost:8080/realms/nest-demo',
      authorizationURL:
        'http://localhost:8080/realms/nest-demo/protocol/openid-connect/auth',
      tokenURL:
        'http://localhost:8080/realms/nest-demo/protocol/openid-connect/token',
      userInfoURL:
        'http://localhost:8080/realms/nest-demo/protocol/openid-connect/userinfo',
      clientID: 'nestjs-app',
      clientSecret: 'ZyfTf17dxAIrO2jbOusG2YSzGANl0TpB',
      callbackURL: 'http://localhost:3000/auth/callback',
      scope: ['openid', 'profile', 'email'],
      passReqToCallback: true,
    });
  }

  async validate(req: Request, issuer: string, profile: any, done: Function) {
    // console.log(arguments);
    // const [, rest] = [...arguments];
    // console.log('rest:', rest);

    const accessToken = req.query['access_token']; // или получаем вручную через axios / code exchange
    console.log('accessToken:', accessToken);

    const user = {
      userId: profile.id || profile.sub,
      username: profile.username || profile.preferred_username,
      email: profile.email,
    };
    done(null, user);
  }
}

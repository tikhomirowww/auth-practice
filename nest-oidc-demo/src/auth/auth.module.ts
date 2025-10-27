import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { OidcStrategy } from './oidc.strategy';
import { JwtModule } from '@nestjs/jwt';
import { SessionSerializer } from './session.serializer';

// @Module({
//   imports: [PassportModule.register({ session: false })],
//   providers: [AuthService],
//   controllers: [AuthController],
// })
@Module({
  imports: [
    PassportModule.register({ session: false }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecret',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, OidcStrategy, SessionSerializer],
  controllers: [AuthController],
})
export class AuthModule {}

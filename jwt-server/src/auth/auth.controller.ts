import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './providers/auth.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { LoginUserDto } from './dtos/login-user.dto';
import type { Response, Request } from 'express';
import { Auth } from './decorators/auth.decorator';
import { AuthType } from './enums/enum-type';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @Auth(AuthType.None)
  public signUp(
    @Body() createUserDto: CreateUserDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.authService.signUp(createUserDto, response);
  }

  @Post('sign-in')
  @Auth(AuthType.None)
  public signIn(
    @Body() loginUserDto: LoginUserDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.authService.signIn(loginUserDto, response);
  }

  @Post('logout')
  public async logout(@Res({ passthrough: true }) response: Response) {
    await this.authService.logout(response);
  }

  @Get('is-auth')
  @Auth(AuthType.None)
  public async isAuthenticated(@Req() req: Request) {
    return this.authService.checkUser(req);
  }

  @Get('refresh-tokens')
  @Auth(AuthType.None)
  public async refreshTokens(
    @Req() req: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.authService.refreshTokens(req, response);
  }
}

import {
  BadRequestException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { CreateUserDto } from '../dtos/create-user.dto';
import { Repository } from 'typeorm';
import { HashingProvider } from './hashing.provider';
import { LoginUserDto } from '../dtos/login-user.dto';
import { GenerateTokensProvider } from './generate-tokens.provider';
import { Response, Request } from 'express';
import jwtConfig from '../config/jwt.config';
import type { ConfigType } from '@nestjs/config';
import { RefreshTokensProvider } from './refresh-tokens.provider';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly hashingProvider: HashingProvider,

    private readonly generateTokensProvider: GenerateTokensProvider,

    private readonly refreshTokensProvider: RefreshTokensProvider,

    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
  ) {}

  public async signUp(createUserDto: CreateUserDto, response: Response) {
    const existingUser = await this.userRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });

    if (existingUser) throw new BadRequestException('User already exists');

    const newUser = this.userRepository.create({
      ...createUserDto,
      password: await this.hashingProvider.hashPassword(createUserDto.password),
    });

    const savedUser = await this.userRepository.save(newUser);

    // Generate tokens immediately
    const { accessToken, refreshToken } =
      await this.generateTokensProvider.generateTokens(savedUser);

    this.setCookiesWithTokens(response, accessToken, refreshToken);

    return { user: savedUser.email };
  }

  public async signIn(loginUserDto: LoginUserDto, response: Response) {
    const existingUser = await this.userRepository.findOne({
      where: {
        email: loginUserDto.email,
      },
    });

    if (!existingUser) throw new BadRequestException('User not found!');

    const isPasswordCorrect = await this.hashingProvider.comparePassword(
      loginUserDto.password,
      existingUser.password!,
    );
    if (!isPasswordCorrect) throw new BadRequestException('Wrong password');

    const { accessToken, refreshToken } =
      await this.generateTokensProvider.generateTokens(existingUser);

    this.setCookiesWithTokens(response, accessToken, refreshToken);

    return { user: existingUser.email };
  }

  public async logout(response: Response) {
    response.clearCookie('accessToken');
    response.clearCookie('refreshToken');
  }

  public async checkUser(req: Request) {
    const token = req.cookies.accessToken;
    if (!token) {
      return null;
    }

    const payload =
      await this.generateTokensProvider.validateAccessToken(token);

    const user = await this.userRepository.findOne({
      where: { id: payload.sub },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return { user: user.email };
  }

  public async refreshTokens(request: any, response: Response) {
    const refreshToken = request.cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    const { accessToken, refreshToken: newRefreshToken } =
      await this.refreshTokensProvider.refreshTokens(refreshToken);
    // Update HTTP-only cookies with new tokens
    response.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.accessTokenTtl * 1000,
    });

    response.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.refreshTokenTtl * 1000,
    });

    return {
      message: 'Tokens refreshed successfully',
    };
  }

  private setCookiesWithTokens(
    response: Response,
    accessToken: string,
    refreshToken: string,
  ) {
    response.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false, // process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.accessTokenTtl * 1000, // Convert to milliseconds
    });

    response.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false, // process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.refreshTokenTtl * 1000, // Convert to milliseconds
    });
  }
}

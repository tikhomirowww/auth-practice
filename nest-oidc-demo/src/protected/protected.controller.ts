import { Controller, Get, UseGuards } from '@nestjs/common';
import { KeycloakGuard } from 'src/auth/keycloak.guard';

@Controller('protected')
export class ProtectedController {
  @UseGuards(KeycloakGuard)
  @Get()
  getSecret() {
    return { message: 'This route is protected by Keycloak!' };
  }
}

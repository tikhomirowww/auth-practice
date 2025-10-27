import { Module } from '@nestjs/common';
import { ProtectedController } from './protected/protected.controller';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [AuthController, ProtectedController],
  providers: [],
})
export class AppModule {}

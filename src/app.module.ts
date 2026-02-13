import { Module } from '@nestjs/common';
import { PrismaModule } from './module/common/prisma/prisma.module';
import { UserModule } from './module/user/user.module';
import { LoggerModule } from './module/common/logger/logger.module';
import { AuthModule } from './module/auth/auth.module';

@Module({
  imports: [PrismaModule, UserModule, LoggerModule, AuthModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}

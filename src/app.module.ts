import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './shared/infrastructure/database/database.module';
import { HealthModule } from './modules/health/health.module';
import { MailModule } from './modules/mail/mail.module';

@Module({
  imports: [ConfigModule, DatabaseModule, MailModule, HealthModule],
})
export class AppModule {}

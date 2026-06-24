import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../../shared/infrastructure/database/database.service';
import { MailService } from '../mail/mail.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly mailService: MailService,
    private readonly databaseService: DatabaseService,
  ) {}

  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('db')
  async checkDatabase() {
    try {
      await this.databaseService.query('SELECT 1 AS ok');
      return {
        database: 'up',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown database error';
      return {
        database: 'down',
        error: message,
        timestamp: new Date().toISOString(),
      };
    }
  }

  @Get('smtp')
  async checkSmtp() {
    const result = await this.mailService.verifySmtpConnection();
    return {
      smtp: result.ok ? 'up' : 'down',
      ...(result.error ? { error: result.error } : {}),
      diagnostics: this.mailService.getSmtpDiagnostics(),
      timestamp: new Date().toISOString(),
    };
  }
}

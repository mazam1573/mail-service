import { Controller, Get } from '@nestjs/common';
import { MailService } from '../mail/mail.service';

@Controller('health')
export class HealthController {
  constructor(private readonly mailService: MailService) {}

  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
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

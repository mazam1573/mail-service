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
    const smtp = await this.mailService.verifySmtpConnection();
    return {
      smtp: smtp ? 'up' : 'down',
      timestamp: new Date().toISOString(),
    };
  }
}

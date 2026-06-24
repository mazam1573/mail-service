import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { MailService } from '../mail.service';
import { EmailResponseDto } from './dto/email-response.dto';
import { SendEmailDto } from './dto/send-email.dto';

@Controller('emails')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Get()
  getApiInfo() {
    return {
      message: 'Use POST to send an email. GET with an id to fetch one email.',
      endpoints: {
        send: { method: 'POST', path: '/v1/emails' },
        getById: { method: 'GET', path: '/v1/emails/:id' },
        retry: { method: 'POST', path: '/v1/emails/:id/retry' },
      },
    };
  }

  @Post()
  async sendEmail(@Body() dto: SendEmailDto): Promise<EmailResponseDto> {
    const email = await this.mailService.sendEmail(dto);
    return EmailResponseDto.fromEntity(email);
  }

  @Get(':id')
  async getEmail(@Param('id') id: string): Promise<EmailResponseDto> {
    const email = await this.mailService.getEmailById(id);
    return EmailResponseDto.fromEntity(email);
  }

  @Post(':id/retry')
  async retryEmail(@Param('id') id: string): Promise<EmailResponseDto> {
    const email = await this.mailService.retryEmail(id);
    return EmailResponseDto.fromEntity(email);
  }
}

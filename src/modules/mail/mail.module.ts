import { Module } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import type { Transporter } from 'nodemailer';
import {
  MAIL_SENDER,
  NODEMAILER_TRANSPORT,
} from '../../common/constants/injection-tokens';
import smtpConfig from '../../config/smtp.config';
import { NodemailerMailSender } from './infrastructure/mail/nodemailer-mail.sender';
import { createSmtpTransport } from './infrastructure/mail/nodemailer-transport.factory';
import { EmailRepository } from './infrastructure/persistence/email.repository';
import { MailController } from './presentation/mail.controller';
import { MailService } from './mail.service';

@Module({
  controllers: [MailController],
  providers: [
    MailService,
    EmailRepository,
    {
      provide: NODEMAILER_TRANSPORT,
      inject: [smtpConfig.KEY],
      useFactory: (config: ConfigType<typeof smtpConfig>): Transporter =>
        createSmtpTransport(config),
    },
    {
      provide: NodemailerMailSender,
      inject: [NODEMAILER_TRANSPORT],
      useFactory: (transport: Transporter): NodemailerMailSender =>
        new NodemailerMailSender(transport),
    },
    {
      provide: MAIL_SENDER,
      useExisting: NodemailerMailSender,
    },
  ],
  exports: [MailService],
})
export class MailModule {}

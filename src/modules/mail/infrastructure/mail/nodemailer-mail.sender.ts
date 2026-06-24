import { Injectable } from '@nestjs/common';
import type { Transporter } from 'nodemailer';
import {
  MailSenderPort,
  OutboundEmail,
  SendResult,
} from '../../application/ports/mail-sender.port';

@Injectable()
export class NodemailerMailSender implements MailSenderPort {
  constructor(private readonly transporter: Transporter) {}

  async send(email: OutboundEmail): Promise<SendResult> {
    const info = await this.transporter.sendMail({
      from: email.from,
      to: email.to,
      cc: email.cc,
      bcc: email.bcc,
      replyTo: email.replyTo,
      subject: email.subject,
      html: email.html,
      text: email.text,
      headers: {
        'X-App-Email-Id': email.id,
      },
    });

    return {
      messageId: info.messageId ?? '',
      accepted: (info.accepted as string[]) ?? [],
      rejected: (info.rejected as string[]) ?? [],
    };
  }

  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      return true;
    } catch {
      return false;
    }
  }
}

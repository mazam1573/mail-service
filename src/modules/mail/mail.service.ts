import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { Email } from './domain/email.entity';
import { EmailStatus } from './domain/email-status.enum';
import { MAIL_SENDER } from '../../common/constants/injection-tokens';
import smtpConfig from '../../config/smtp.config';
import type { MailSenderPort } from './application/ports/mail-sender.port';
import { EmailRepository } from './infrastructure/persistence/email.repository';
import { SendEmailDto } from './presentation/dto/send-email.dto';

@Injectable()
export class MailService {
  constructor(
    private readonly emailRepository: EmailRepository,
    @Inject(MAIL_SENDER)
    private readonly mailSender: MailSenderPort,
    @Inject(smtpConfig.KEY)
    private readonly smtp: ConfigType<typeof smtpConfig>,
  ) {}

  async sendEmail(dto: SendEmailDto): Promise<Email> {
    if (dto.idempotencyKey) {
      const existing = await this.emailRepository.findByIdempotencyKey(
        dto.idempotencyKey,
      );
      if (existing) {
        return existing;
      }
    }

    const email = await this.emailRepository.create({
      to: dto.to,
      cc: dto.cc?.join(','),
      bcc: dto.bcc?.join(','),
      fromAddress: dto.from ?? this.smtp.from,
      replyTo: dto.replyTo,
      subject: dto.subject,
      htmlBody: dto.html,
      textBody: dto.text,
      idempotencyKey: dto.idempotencyKey,
    });

    return this.deliverEmail(email);
  }

  async getEmailById(id: string): Promise<Email> {
    const email = await this.emailRepository.findById(id);
    if (!email) {
      throw new NotFoundException(`Email ${id} not found`);
    }
    return email;
  }

  async retryEmail(id: string): Promise<Email> {
    const email = await this.getEmailById(id);

    if (email.status === EmailStatus.SENT) {
      throw new ConflictException(`Email ${id} was already sent`);
    }

    return this.deliverEmail(email);
  }

  async verifySmtpConnection(): Promise<{ ok: boolean; error?: string }> {
    return this.mailSender.verifyConnection();
  }

  getSmtpDiagnostics() {
    return {
      host: this.smtp.host,
      port: this.smtp.port,
      secure: this.smtp.secure,
      requireTls: this.smtp.requireTls,
      user: this.smtp.user,
      from: this.smtp.from,
      pool: this.smtp.pool,
      passwordConfigured: this.smtp.pass.length > 0,
      passwordLength: this.smtp.pass.length,
    };
  }

  private async deliverEmail(email: Email): Promise<Email> {
    await this.emailRepository.markProcessing(email.id);

    try {
      const result = await this.mailSender.send({
        id: email.id,
        from: email.fromAddress,
        to: email.to,
        cc: email.cc ?? undefined,
        bcc: email.bcc ?? undefined,
        replyTo: email.replyTo ?? undefined,
        subject: email.subject,
        html: email.htmlBody ?? undefined,
        text: email.textBody ?? undefined,
      });

      return this.emailRepository.markSent(email.id, result.messageId);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown mail delivery error';

      try {
        return await this.emailRepository.markFailed(email.id, message);
      } catch {
        throw new Error(`Mail delivery failed: ${message}`);
      }
    }
  }
}

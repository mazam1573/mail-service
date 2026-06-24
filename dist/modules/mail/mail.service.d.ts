import type { ConfigType } from '@nestjs/config';
import { Email } from './domain/email.entity';
import smtpConfig from '../../config/smtp.config';
import type { MailSenderPort } from './application/ports/mail-sender.port';
import { EmailRepository } from './infrastructure/persistence/email.repository';
import { SendEmailDto } from './presentation/dto/send-email.dto';
export declare class MailService {
    private readonly emailRepository;
    private readonly mailSender;
    private readonly smtp;
    constructor(emailRepository: EmailRepository, mailSender: MailSenderPort, smtp: ConfigType<typeof smtpConfig>);
    sendEmail(dto: SendEmailDto): Promise<Email>;
    getEmailById(id: string): Promise<Email>;
    retryEmail(id: string): Promise<Email>;
    verifySmtpConnection(): Promise<{
        ok: boolean;
        error?: string;
    }>;
    getSmtpDiagnostics(): {
        host: string;
        port: number;
        secure: boolean;
        requireTls: boolean;
        user: string;
        from: string;
        pool: boolean;
        passwordConfigured: boolean;
        passwordLength: number;
    };
    private deliverEmail;
}

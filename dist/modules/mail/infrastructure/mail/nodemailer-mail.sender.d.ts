import type { Transporter } from 'nodemailer';
import { MailSenderPort, OutboundEmail, SendResult } from '../../application/ports/mail-sender.port';
export declare class NodemailerMailSender implements MailSenderPort {
    private readonly transporter;
    constructor(transporter: Transporter);
    send(email: OutboundEmail): Promise<SendResult>;
    verifyConnection(): Promise<{
        ok: boolean;
        error?: string;
    }>;
}

import { EmailStatus } from './email-status.enum';
export interface Email {
    id: string;
    to: string;
    cc: string | null;
    bcc: string | null;
    fromAddress: string;
    replyTo: string | null;
    subject: string;
    htmlBody: string | null;
    textBody: string | null;
    status: EmailStatus;
    messageId: string | null;
    idempotencyKey: string | null;
    attemptCount: number;
    lastError: string | null;
    sentAt: Date | null;
    failedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

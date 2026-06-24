import { EmailStatus } from '../../domain/email-status.enum';
export declare class EmailResponseDto {
    id: string;
    to: string;
    subject: string;
    status: EmailStatus;
    messageId: string | null;
    lastError: string | null;
    sentAt: string | null;
    failedAt: string | null;
    createdAt: string;
    static fromEntity(email: {
        id: string;
        to: string;
        subject: string;
        status: EmailStatus;
        messageId: string | null;
        lastError: string | null;
        sentAt: Date | null;
        failedAt: Date | null;
        createdAt: Date;
    }): EmailResponseDto;
}

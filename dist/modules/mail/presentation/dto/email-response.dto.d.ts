import { EmailStatus } from '../../domain/email-status.enum';
export declare class EmailResponseDto {
    id: string;
    to: string;
    subject: string;
    status: EmailStatus;
    messageId: string | null;
    lastError: string | null;
    sentAt: Date | null;
    failedAt: Date | null;
    createdAt: Date;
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

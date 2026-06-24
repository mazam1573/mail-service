import { EmailStatus } from '../../domain/email-status.enum';

export class EmailResponseDto {
  id!: string;
  to!: string;
  subject!: string;
  status!: EmailStatus;
  messageId!: string | null;
  lastError!: string | null;
  sentAt!: string | null;
  failedAt!: string | null;
  createdAt!: string;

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
  }): EmailResponseDto {
    const dto = new EmailResponseDto();
    dto.id = email.id;
    dto.to = email.to;
    dto.subject = email.subject;
    dto.status = email.status;
    dto.messageId = email.messageId;
    dto.lastError = email.lastError;
    dto.sentAt = email.sentAt?.toISOString() ?? null;
    dto.failedAt = email.failedAt?.toISOString() ?? null;
    dto.createdAt = email.createdAt.toISOString();
    return dto;
  }
}

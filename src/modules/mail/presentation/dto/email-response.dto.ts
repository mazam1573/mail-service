import { EmailStatus } from '../../domain/email-status.enum';

export class EmailResponseDto {
  id!: string;
  to!: string;
  subject!: string;
  status!: EmailStatus;
  messageId!: string | null;
  lastError!: string | null;
  sentAt!: Date | null;
  failedAt!: Date | null;
  createdAt!: Date;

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
    dto.sentAt = email.sentAt;
    dto.failedAt = email.failedAt;
    dto.createdAt = email.createdAt;
    return dto;
  }
}

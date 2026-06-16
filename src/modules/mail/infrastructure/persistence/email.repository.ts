import { Injectable } from '@nestjs/common';
import { Email, EmailStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../../../shared/infrastructure/database/prisma.service';

export interface CreateEmailInput {
  to: string;
  cc?: string;
  bcc?: string;
  fromAddress: string;
  replyTo?: string;
  subject: string;
  htmlBody?: string;
  textBody?: string;
  idempotencyKey?: string;
}

@Injectable()
export class EmailRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByIdempotencyKey(idempotencyKey: string): Promise<Email | null> {
    return this.prisma.email.findUnique({
      where: { idempotencyKey },
    });
  }

  findById(id: string): Promise<Email | null> {
    return this.prisma.email.findUnique({
      where: { id },
    });
  }

  create(data: CreateEmailInput): Promise<Email> {
    return this.prisma.email.create({
      data: {
        ...data,
        status: EmailStatus.QUEUED,
      },
    });
  }

  markProcessing(id: string): Promise<Email> {
    return this.prisma.email.update({
      where: { id },
      data: {
        status: EmailStatus.PROCESSING,
        attemptCount: { increment: 1 },
      },
    });
  }

  markSent(id: string, messageId: string): Promise<Email> {
    return this.prisma.email.update({
      where: { id },
      data: {
        status: EmailStatus.SENT,
        messageId,
        sentAt: new Date(),
        lastError: null,
      },
    });
  }

  markFailed(id: string, error: string): Promise<Email> {
    return this.prisma.email.update({
      where: { id },
      data: {
        status: EmailStatus.FAILED,
        failedAt: new Date(),
        lastError: error,
      },
    });
  }

  findMany(args?: Prisma.EmailFindManyArgs): Promise<Email[]> {
    return this.prisma.email.findMany(args);
  }
}

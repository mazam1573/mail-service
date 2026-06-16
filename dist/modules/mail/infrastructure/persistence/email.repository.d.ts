import { Email, Prisma } from '@prisma/client';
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
export declare class EmailRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findByIdempotencyKey(idempotencyKey: string): Promise<Email | null>;
    findById(id: string): Promise<Email | null>;
    create(data: CreateEmailInput): Promise<Email>;
    markProcessing(id: string): Promise<Email>;
    markSent(id: string, messageId: string): Promise<Email>;
    markFailed(id: string, error: string): Promise<Email>;
    findMany(args?: Prisma.EmailFindManyArgs): Promise<Email[]>;
}

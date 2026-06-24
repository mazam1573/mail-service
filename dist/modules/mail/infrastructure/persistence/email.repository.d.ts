import { Email } from '../../domain/email.entity';
import { DatabaseService } from '../../../../shared/infrastructure/database/database.service';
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
    private readonly db;
    constructor(db: DatabaseService);
    findByIdempotencyKey(idempotencyKey: string): Promise<Email | null>;
    findById(id: string): Promise<Email | null>;
    create(data: CreateEmailInput): Promise<Email>;
    markProcessing(id: string): Promise<Email>;
    markSent(id: string, messageId: string): Promise<Email>;
    markFailed(id: string, error: string): Promise<Email>;
    private requireById;
}

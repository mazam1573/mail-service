import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Email } from '../../domain/email.entity';
import { EmailStatus } from '../../domain/email-status.enum';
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

interface EmailRow {
  id: string;
  to: string;
  cc: string | null;
  bcc: string | null;
  from_address: string;
  reply_to: string | null;
  subject: string;
  html_body: string | null;
  text_body: string | null;
  status: EmailStatus;
  message_id: string | null;
  idempotency_key: string | null;
  attempt_count: number;
  last_error: string | null;
  sent_at: Date | null;
  failed_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

@Injectable()
export class EmailRepository {
  constructor(private readonly db: DatabaseService) {}

  async findByIdempotencyKey(idempotencyKey: string): Promise<Email | null> {
    const rows = await this.db.query<EmailRow[]>(
      'SELECT * FROM emails WHERE idempotency_key = ? LIMIT 1',
      [idempotencyKey],
    );
    return rows[0] ? mapRowToEmail(rows[0]) : null;
  }

  async findById(id: string): Promise<Email | null> {
    const rows = await this.db.query<EmailRow[]>(
      'SELECT * FROM emails WHERE id = ? LIMIT 1',
      [id],
    );
    return rows[0] ? mapRowToEmail(rows[0]) : null;
  }

  async create(data: CreateEmailInput): Promise<Email> {
    const id = randomUUID();
    await this.db.query(
      `INSERT INTO emails (
        id, \`to\`, cc, bcc, from_address, reply_to, subject,
        html_body, text_body, status, idempotency_key, attempt_count,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW(3), NOW(3))`,
      [
        id,
        data.to,
        data.cc ?? null,
        data.bcc ?? null,
        data.fromAddress,
        data.replyTo ?? null,
        data.subject,
        data.htmlBody ?? null,
        data.textBody ?? null,
        EmailStatus.QUEUED,
        data.idempotencyKey ?? null,
      ],
    );
    const email = await this.findById(id);
    if (!email) {
      throw new Error(`Failed to create email ${id}`);
    }
    return email;
  }

  async markProcessing(id: string): Promise<Email> {
    await this.db.query(
      `UPDATE emails
       SET status = ?, attempt_count = attempt_count + 1, updated_at = NOW(3)
       WHERE id = ?`,
      [EmailStatus.PROCESSING, id],
    );
    return this.requireById(id);
  }

  async markSent(id: string, messageId: string): Promise<Email> {
    await this.db.query(
      `UPDATE emails
       SET status = ?, message_id = ?, sent_at = NOW(3), last_error = NULL, updated_at = NOW(3)
       WHERE id = ?`,
      [EmailStatus.SENT, messageId, id],
    );
    return this.requireById(id);
  }

  async markFailed(id: string, error: string): Promise<Email> {
    await this.db.query(
      `UPDATE emails
       SET status = ?, failed_at = NOW(3), last_error = ?, updated_at = NOW(3)
       WHERE id = ?`,
      [EmailStatus.FAILED, error, id],
    );
    return this.requireById(id);
  }

  private async requireById(id: string): Promise<Email> {
    const email = await this.findById(id);
    if (!email) {
      throw new Error(`Email ${id} not found`);
    }
    return email;
  }
}

function mapRowToEmail(row: EmailRow): Email {
  return {
    id: String(row.id),
    to: String(row.to),
    cc: row.cc,
    bcc: row.bcc,
    fromAddress: String(row.from_address),
    replyTo: row.reply_to,
    subject: String(row.subject),
    htmlBody: row.html_body,
    textBody: row.text_body,
    status: row.status as EmailStatus,
    messageId: row.message_id,
    idempotencyKey: row.idempotency_key,
    attemptCount: Number(row.attempt_count),
    lastError: row.last_error,
    sentAt: row.sent_at ? new Date(row.sent_at) : null,
    failedAt: row.failed_at ? new Date(row.failed_at) : null,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  };
}

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailRepository = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const email_status_enum_1 = require("../../domain/email-status.enum");
const database_service_1 = require("../../../../shared/infrastructure/database/database.service");
let EmailRepository = class EmailRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async findByIdempotencyKey(idempotencyKey) {
        const rows = await this.db.query('SELECT * FROM emails WHERE idempotency_key = ? LIMIT 1', [idempotencyKey]);
        return rows[0] ? mapRowToEmail(rows[0]) : null;
    }
    async findById(id) {
        const rows = await this.db.query('SELECT * FROM emails WHERE id = ? LIMIT 1', [id]);
        return rows[0] ? mapRowToEmail(rows[0]) : null;
    }
    async create(data) {
        const id = (0, crypto_1.randomUUID)();
        await this.db.query(`INSERT INTO emails (
        id, \`to\`, cc, bcc, from_address, reply_to, subject,
        html_body, text_body, status, idempotency_key, attempt_count,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW(3), NOW(3))`, [
            id,
            data.to,
            data.cc ?? null,
            data.bcc ?? null,
            data.fromAddress,
            data.replyTo ?? null,
            data.subject,
            data.htmlBody ?? null,
            data.textBody ?? null,
            email_status_enum_1.EmailStatus.QUEUED,
            data.idempotencyKey ?? null,
        ]);
        const email = await this.findById(id);
        if (!email) {
            throw new Error(`Failed to create email ${id}`);
        }
        return email;
    }
    async markProcessing(id) {
        await this.db.query(`UPDATE emails
       SET status = ?, attempt_count = attempt_count + 1, updated_at = NOW(3)
       WHERE id = ?`, [email_status_enum_1.EmailStatus.PROCESSING, id]);
        return this.requireById(id);
    }
    async markSent(id, messageId) {
        await this.db.query(`UPDATE emails
       SET status = ?, message_id = ?, sent_at = NOW(3), last_error = NULL, updated_at = NOW(3)
       WHERE id = ?`, [email_status_enum_1.EmailStatus.SENT, messageId, id]);
        return this.requireById(id);
    }
    async markFailed(id, error) {
        await this.db.query(`UPDATE emails
       SET status = ?, failed_at = NOW(3), last_error = ?, updated_at = NOW(3)
       WHERE id = ?`, [email_status_enum_1.EmailStatus.FAILED, error, id]);
        return this.requireById(id);
    }
    async requireById(id) {
        const email = await this.findById(id);
        if (!email) {
            throw new Error(`Email ${id} not found`);
        }
        return email;
    }
};
exports.EmailRepository = EmailRepository;
exports.EmailRepository = EmailRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], EmailRepository);
function mapRowToEmail(row) {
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
        status: row.status,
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
//# sourceMappingURL=email.repository.js.map
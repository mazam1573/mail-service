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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const email_status_enum_1 = require("./domain/email-status.enum");
const injection_tokens_1 = require("../../common/constants/injection-tokens");
const smtp_config_1 = __importDefault(require("../../config/smtp.config"));
const email_repository_1 = require("./infrastructure/persistence/email.repository");
let MailService = class MailService {
    emailRepository;
    mailSender;
    smtp;
    constructor(emailRepository, mailSender, smtp) {
        this.emailRepository = emailRepository;
        this.mailSender = mailSender;
        this.smtp = smtp;
    }
    async sendEmail(dto) {
        if (dto.idempotencyKey) {
            const existing = await this.emailRepository.findByIdempotencyKey(dto.idempotencyKey);
            if (existing) {
                return existing;
            }
        }
        const email = await this.emailRepository.create({
            to: dto.to,
            cc: dto.cc?.join(','),
            bcc: dto.bcc?.join(','),
            fromAddress: dto.from ?? this.smtp.from,
            replyTo: dto.replyTo,
            subject: dto.subject,
            htmlBody: dto.html,
            textBody: dto.text,
            idempotencyKey: dto.idempotencyKey,
        });
        return this.deliverEmail(email);
    }
    async getEmailById(id) {
        const email = await this.emailRepository.findById(id);
        if (!email) {
            throw new common_1.NotFoundException(`Email ${id} not found`);
        }
        return email;
    }
    async retryEmail(id) {
        const email = await this.getEmailById(id);
        if (email.status === email_status_enum_1.EmailStatus.SENT) {
            throw new common_1.ConflictException(`Email ${id} was already sent`);
        }
        return this.deliverEmail(email);
    }
    async verifySmtpConnection() {
        return this.mailSender.verifyConnection();
    }
    getSmtpDiagnostics() {
        return {
            host: this.smtp.host,
            port: this.smtp.port,
            secure: this.smtp.secure,
            requireTls: this.smtp.requireTls,
            user: this.smtp.user,
            from: this.smtp.from,
            pool: this.smtp.pool,
            passwordConfigured: this.smtp.pass.length > 0,
            passwordLength: this.smtp.pass.length,
        };
    }
    async deliverEmail(email) {
        await this.emailRepository.markProcessing(email.id);
        try {
            const result = await this.mailSender.send({
                id: email.id,
                from: email.fromAddress,
                to: email.to,
                cc: email.cc ?? undefined,
                bcc: email.bcc ?? undefined,
                replyTo: email.replyTo ?? undefined,
                subject: email.subject,
                html: email.htmlBody ?? undefined,
                text: email.textBody ?? undefined,
            });
            return this.emailRepository.markSent(email.id, result.messageId);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown mail delivery error';
            try {
                return await this.emailRepository.markFailed(email.id, message);
            }
            catch {
                throw new Error(`Mail delivery failed: ${message}`);
            }
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(injection_tokens_1.MAIL_SENDER)),
    __param(2, (0, common_1.Inject)(smtp_config_1.default.KEY)),
    __metadata("design:paramtypes", [email_repository_1.EmailRepository, Object, void 0])
], MailService);
//# sourceMappingURL=mail.service.js.map
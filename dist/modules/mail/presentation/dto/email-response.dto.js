"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailResponseDto = void 0;
class EmailResponseDto {
    id;
    to;
    subject;
    status;
    messageId;
    lastError;
    sentAt;
    failedAt;
    createdAt;
    static fromEntity(email) {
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
exports.EmailResponseDto = EmailResponseDto;
//# sourceMappingURL=email-response.dto.js.map
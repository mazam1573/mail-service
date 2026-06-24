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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailController = void 0;
const common_1 = require("@nestjs/common");
const mail_service_1 = require("../mail.service");
const email_response_dto_1 = require("./dto/email-response.dto");
const send_email_dto_1 = require("./dto/send-email.dto");
let MailController = class MailController {
    mailService;
    constructor(mailService) {
        this.mailService = mailService;
    }
    getApiInfo() {
        return {
            message: 'Use POST to send an email. GET with an id to fetch one email.',
            endpoints: {
                send: { method: 'POST', path: '/v1/emails' },
                getById: { method: 'GET', path: '/v1/emails/:id' },
                retry: { method: 'POST', path: '/v1/emails/:id/retry' },
            },
        };
    }
    async sendEmail(dto) {
        const email = await this.mailService.sendEmail(dto);
        return email_response_dto_1.EmailResponseDto.fromEntity(email);
    }
    async getEmail(id) {
        const email = await this.mailService.getEmailById(id);
        return email_response_dto_1.EmailResponseDto.fromEntity(email);
    }
    async retryEmail(id) {
        const email = await this.mailService.retryEmail(id);
        return email_response_dto_1.EmailResponseDto.fromEntity(email);
    }
};
exports.MailController = MailController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MailController.prototype, "getApiInfo", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [send_email_dto_1.SendEmailDto]),
    __metadata("design:returntype", Promise)
], MailController.prototype, "sendEmail", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MailController.prototype, "getEmail", null);
__decorate([
    (0, common_1.Post)(':id/retry'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MailController.prototype, "retryEmail", null);
exports.MailController = MailController = __decorate([
    (0, common_1.Controller)('emails'),
    __metadata("design:paramtypes", [mail_service_1.MailService])
], MailController);
//# sourceMappingURL=mail.controller.js.map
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
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../../shared/infrastructure/database/database.service");
const mail_service_1 = require("../mail/mail.service");
let HealthController = class HealthController {
    mailService;
    databaseService;
    constructor(mailService, databaseService) {
        this.mailService = mailService;
        this.databaseService = databaseService;
    }
    check() {
        return {
            status: 'ok',
            timestamp: new Date().toISOString(),
        };
    }
    async checkDatabase() {
        try {
            await this.databaseService.query('SELECT 1 AS ok');
            return {
                database: 'up',
                timestamp: new Date().toISOString(),
            };
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown database error';
            return {
                database: 'down',
                error: message,
                timestamp: new Date().toISOString(),
            };
        }
    }
    async checkSmtp() {
        const result = await this.mailService.verifySmtpConnection();
        return {
            smtp: result.ok ? 'up' : 'down',
            ...(result.error ? { error: result.error } : {}),
            diagnostics: this.mailService.getSmtpDiagnostics(),
            timestamp: new Date().toISOString(),
        };
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "check", null);
__decorate([
    (0, common_1.Get)('db'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "checkDatabase", null);
__decorate([
    (0, common_1.Get)('smtp'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "checkSmtp", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health'),
    __metadata("design:paramtypes", [mail_service_1.MailService,
        database_service_1.DatabaseService])
], HealthController);
//# sourceMappingURL=health.controller.js.map